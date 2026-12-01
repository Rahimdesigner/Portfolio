/** Validation shared by the contact form (client) and /api/contact (server). */

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 120,
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

export function validateContact(
  input: Partial<Record<keyof ContactInput, unknown>>,
): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(input.name);
  const email = str(input.email);
  const subject = str(input.subject);
  const message = str(input.message);
  const errors: ContactErrors = {};
  const L = CONTACT_LIMITS;

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < L.nameMin) errors.name = "Name must be at least 2 characters.";
  else if (name.length > L.nameMax) errors.name = `Name must be under ${L.nameMax} characters.`;
  else if (/[\r\n]/.test(name)) errors.name = "Name can't contain line breaks.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > L.emailMax || !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";

  // The subject ends up in an email header, so line breaks are rejected outright.
  if (!subject) errors.subject = "Please add a subject.";
  else if (subject.length < L.subjectMin) errors.subject = `Subject must be at least ${L.subjectMin} characters.`;
  else if (subject.length > L.subjectMax) errors.subject = `Subject must be under ${L.subjectMax} characters.`;
  else if (/[\r\n]/.test(subject)) errors.subject = "Subject can't contain line breaks.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < L.messageMin)
    errors.message = `Message must be at least ${L.messageMin} characters.`;
  else if (message.length > L.messageMax)
    errors.message = `Message must be under ${L.messageMax} characters.`;

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, subject, message } };
}
