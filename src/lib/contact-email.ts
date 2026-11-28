import { createHmac } from 'node:crypto';
import { CONTACT_SUBJECTS, type ContactData } from './contact';

export function escapeHtml(text: string): string {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (character) => entities[character]);
}

export function createContactEmail(data: ContactData, to: string, secret: string) {
  const subjectLabel = CONTACT_SUBJECTS[data.temat_wybrany];
  const entries: [string, string, string?][] = [
    ['Imię i nazwisko', data.name],
    ['E-mail', data.email, `mailto:${data.email}`],
    ['Telefon', data.phone, `tel:${data.phone.replace(/[ ()-]/g, '')}`],
    ['Temat', subjectLabel],
    ['Miejscowość działki', data.locality],
    ['Zakres budowy', data.scope],
    ['Projekt', data.project],
    ['Link do projektu', data.projectUrl],
    ['Nieruchomość', data.property],
    ['Preferowana pora kontaktu', data.contactTime],
    ['Wiadomość', data.message],
  ];
  const fields = entries.filter(([, value]) => value);
  const htmlFields = fields.map(([label, value, href]) => {
    const escaped = escapeHtml(value);
    const displayed = href ? `<a href="${escapeHtml(href)}">${escaped}</a>` : escaped;
    return `<p style="white-space:pre-wrap"><strong>${escapeHtml(label)}:</strong> ${displayed}</p>`;
  }).join('');
  const payload = {
    from: 'Formularz InvestDom <formularz@investdom.com.pl>',
    to: [to],
    ...(data.email ? { reply_to: data.email } : {}),
    subject: `Nowa wiadomość od ${data.name} - ${subjectLabel}`,
    text: fields.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<!doctype html><html lang="pl"><head><meta charset="utf-8"></head>
      <body style="font-family:Arial,sans-serif;line-height:1.6;color:#333">
        <main style="max-width:600px;margin:auto;padding:20px">
          <h1 style="font-size:24px;color:#1a3b5d">Nowa wiadomość z formularza INVESTDOM</h1>
          ${htmlFields}
          <p style="font-size:12px;color:#555">Formularz kontaktowy investdom.com.pl</p>
        </main>
      </body></html>`,
  };
  const body = JSON.stringify(payload);
  // Retrying the same payload keeps the idempotency key free of personal data.
  return { body, idempotencyKey: `contact-v1-${createHmac('sha256', secret).update(body).digest('hex')}` };
}
