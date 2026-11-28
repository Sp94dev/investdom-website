import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const compile = (source) => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (source) => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const contactUrl = url(compile(await readFile(new URL('../src/lib/contact.ts', import.meta.url), 'utf8')));
const { validateContactData, contactHref } = await import(contactUrl);
const emailSource = compile(await readFile(new URL('../src/lib/contact-email.ts', import.meta.url), 'utf8')).replace("from './contact'", `from '${contactUrl}'`);
const { createContactEmail } = await import(url(emailSource));
const base = { name: 'Jan Kowalski', email: '', phone: '123456789', temat_wybrany: 'inne', message: '' };

test('validates alternative contact methods and supplied values', () => {
  assert.equal(validateContactData(base).ok, true);
  assert.equal(validateContactData({ ...base, phone: '', email: 'jan@example.pl' }).ok, true);
  assert.equal(validateContactData({ ...base, phone: '' }).ok, false);
  assert.equal(validateContactData({ ...base, email: 'wrong' }).ok, false);
  assert.equal(validateContactData({ ...base, phone: '123' }).ok, false);
});

test('build quote requires location and scope and validates project URL', () => {
  const build = { ...base, temat_wybrany: 'budowa', locality: 'Bielsko-Biała', scope: 'stan deweloperski', project: 'Dom A', projectUrl: 'https://example.com/a' };
  assert.equal(validateContactData(build).ok, true);
  assert.equal(validateContactData({ ...build, locality: '' }).ok, false);
  assert.equal(validateContactData({ ...build, scope: '' }).ok, false);
  assert.equal(validateContactData({ ...build, projectUrl: 'javascript:alert(1)' }).ok, false);
});

test('contact links retain topic and reference', () => {
  const link = new URL(contactHref('ogladanie', 'Dom & ogród'), 'https://example.com');
  assert.equal(link.searchParams.get('temat'), 'ogladanie');
  assert.equal(link.searchParams.get('nieruchomosc'), 'Dom & ogród');
  assert.equal(link.hash, '#kontakt');
  assert.equal(new URL(contactHref('budowa', 'Projekt A'), 'https://example.com').searchParams.get('projekt'), 'Projekt A');
});

test('email includes context and only sets reply-to for email contacts', () => {
  const validated = validateContactData({ ...base, temat_wybrany: 'ogladanie', property: '<Dom>', contactTime: 'wieczorem' });
  assert.equal(validated.ok, true);
  const first = createContactEmail(validated.data, 'test@example.com', 'secret');
  const payload = JSON.parse(first.body);
  assert.equal('reply_to' in payload, false);
  assert.match(payload.text, /Nieruchomość: <Dom>/);
  assert.match(payload.html, /&lt;Dom&gt;/);
  assert.equal(createContactEmail(validated.data, 'test@example.com', 'secret').idempotencyKey, first.idempotencyKey);
  assert.equal(JSON.parse(createContactEmail({ ...validated.data, email: 'jan@example.pl' }, 'test@example.com', 'secret').body).reply_to, 'jan@example.pl');
});
