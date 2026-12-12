// Validation rules shared by the contact form (browser) and /api/contact (server).
// The database enforces the same limits again in supabase/schema.sql.

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asText = (value) => (typeof value === 'string' ? value : '');

export function normalizeContact(input = {}) {
  return {
    name: asText(input.name).trim().replace(/\s+/g, ' '),
    email: asText(input.email).trim().toLowerCase(),
    message: asText(input.message).trim(),
  };
}

/** Returns { field: 'error message' } for every invalid field; empty object when valid. */
export function validateContact({ name, email, message }) {
  const { name: n, email: e, message: m } = CONTACT_LIMITS;
  const errors = {};

  if (name.length < n.min) errors.name = 'Please enter your name.';
  else if (name.length > n.max) errors.name = `Please keep your name under ${n.max} characters.`;

  if (!EMAIL_RE.test(email) || email.length > e.max) errors.email = 'Please enter a valid email address.';

  if (message.length < m.min) errors.message = `Please write at least ${m.min} characters.`;
  else if (message.length > m.max) errors.message = `Please keep your message under ${m.max} characters.`;

  return errors;
}
