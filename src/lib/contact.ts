export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  phone: 32,
  locality: 200,
  scope: 500,
  project: 200,
  projectUrl: 2048,
  property: 200,
  contactTime: 200,
  message: 5000,
} as const;

export const CONTACT_SUBJECTS = {
  inne: 'Inne zapytanie',
  budowa: 'Wycena budowy na własnej działce',
  ogladanie: 'Umówienie oglądania nieruchomości',
  kupno: 'Chcę kupić dom',
} as const;

export function contactHref(subject?: 'budowa' | 'ogladanie', reference?: string): string {
  if (!subject) return '/#kontakt';
  const params = new URLSearchParams({ temat: subject });
  if (reference) params.set(subject === 'budowa' ? 'projekt' : 'nieruchomosc', reference);
  return `/?${params.toString()}#kontakt`;
}

export const PHONE_PATTERN = String.raw`\+?[0-9 \-\(\)]{9,32}`;
const phonePattern = new RegExp(`^(?:${PHONE_PATTERN})$`);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const singleLineControlCharacters = /[\u0000-\u001f\u007f]/;
export const CONTACT_MESSAGES = {
  success: 'Dziękujemy! Wiadomość została wysłana pomyślnie.',
  loading: 'Wysyłanie wiadomości...',
  invalid: 'Sprawdź dane formularza i spróbuj ponownie.',
  tooLarge: 'Wiadomość jest zbyt długa. Skróć ją i spróbuj ponownie.',
  unavailable: 'Nie udało się potwierdzić wysyłki wiadomości. Spróbuj ponownie później lub skontaktuj się z nami telefonicznie.',
  connection: 'Nie udało się potwierdzić wysyłki. Sprawdź połączenie i spróbuj ponownie z tą samą treścią lub zadzwoń do nas.',
} as const;
export type ContactSubject = keyof typeof CONTACT_SUBJECTS;
export type ContactField = keyof typeof CONTACT_LIMITS | 'temat_wybrany';
export type ContactData = Record<keyof typeof CONTACT_LIMITS, string> & { temat_wybrany: ContactSubject };
type ContactValidation = { ok: true; data: ContactData } | { ok: false; error: string; field?: ContactField };

export function validateContactData(value: unknown): ContactValidation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, error: CONTACT_MESSAGES.invalid };
  const input = value as Record<string, unknown>;
  const normalized: Record<string, string> = {};
  for (const field of Object.keys(CONTACT_LIMITS) as (keyof typeof CONTACT_LIMITS)[]) {
    const raw = input[field] ?? '';
    if (typeof raw !== 'string') return { ok: false, error: CONTACT_MESSAGES.invalid, field };
    const text = (field === 'message' ? raw.replace(/\r\n?/g, '\n') : raw).trim();
    if (text.length > CONTACT_LIMITS[field] || (field === 'message' ? /\u0000/.test(text) : singleLineControlCharacters.test(text))) {
      return { ok: false, error: `Sprawdź pole (limit ${CONTACT_LIMITS[field]} znaków).`, field };
    }
    normalized[field] = text;
  }
  if (!normalized.name) return { ok: false, error: 'Podaj imię i nazwisko.', field: 'name' };
  if (!normalized.email && !normalized.phone) {
    return { ok: false, error: 'Podaj numer telefonu lub adres e-mail.', field: 'phone' };
  }
  if (normalized.email && !emailPattern.test(normalized.email)) {
    return { ok: false, error: 'Podaj poprawny adres e-mail.', field: 'email' };
  }
  const digits = normalized.phone.replace(/\D/g, '');
  if (normalized.phone && (!phonePattern.test(normalized.phone) || digits.length < 9 || digits.length > 15)) {
    return { ok: false, error: 'Podaj poprawny numer telefonu (od 9 do 15 cyfr).', field: 'phone' };
  }
  if (typeof input.temat_wybrany !== 'string' || !Object.hasOwn(CONTACT_SUBJECTS, input.temat_wybrany)) {
    return { ok: false, error: 'Wybierz temat z listy.', field: 'temat_wybrany' };
  }
  if (input.temat_wybrany === 'budowa') {
    if (!normalized.locality) return { ok: false, error: 'Podaj miejscowość działki.', field: 'locality' };
    if (!normalized.scope) return { ok: false, error: 'Podaj zakres budowy.', field: 'scope' };
  }
  if (normalized.projectUrl) {
    let protocol: string | undefined;
    try {
      protocol = new URL(normalized.projectUrl).protocol;
    } catch {
      // An invalid URL has no usable protocol.
    }
    if (protocol !== 'http:' && protocol !== 'https:') {
      return { ok: false, error: 'Podaj poprawny adres projektu zaczynający się od http:// lub https://.', field: 'projectUrl' };
    }
  }
  return { ok: true, data: { ...normalized, temat_wybrany: input.temat_wybrany } as ContactData };
}
