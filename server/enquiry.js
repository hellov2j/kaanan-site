const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v) => (typeof v === 'string' ? v.trim() : '');

// Returns { ok: true, value } or { ok: false, errors: { field: message } }.
export function validateEnquiry(body) {
  if (!body || typeof body !== 'object') return { ok: false, errors: { form: 'Invalid request.' } };
  const value = { name: str(body.name), email: str(body.email), phone: str(body.phone), message: str(body.message) };
  const errors = {};
  if (!value.name || value.name.length > 120) errors.name = 'Please enter your name.';
  if (!EMAIL.test(value.email) || value.email.length > 254) errors.email = 'Please enter a valid email address.';
  if (value.phone.length > 20) errors.phone = 'Phone number is too long.';
  if (value.message.length > 2000) errors.message = 'Message must be under 2000 characters.';
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
