import { describe, it, expect } from 'vitest';
import { validateEnquiry } from './enquiry.js';

const good = { name: 'Asha Rao', email: 'asha@example.com', phone: '+91 90000 00000', message: 'Site visit please' };

describe('validateEnquiry', () => {
  it('accepts a complete enquiry and trims fields', () => {
    const r = validateEnquiry({ ...good, name: '  Asha Rao ' });
    expect(r.ok).toBe(true);
    expect(r.value.name).toBe('Asha Rao');
  });
  it('accepts a missing phone and message', () => {
    expect(validateEnquiry({ name: 'A', email: 'a@b.co' }).ok).toBe(true);
  });
  it('rejects a missing name and a bad email with field errors', () => {
    const r = validateEnquiry({ name: ' ', email: 'not-an-email' });
    expect(r.ok).toBe(false);
    expect(Object.keys(r.errors).sort()).toEqual(['email', 'name']);
  });
  it('rejects an oversize message and phone', () => {
    const r = validateEnquiry({ ...good, phone: '1'.repeat(21), message: 'x'.repeat(2001) });
    expect(Object.keys(r.errors).sort()).toEqual(['message', 'phone']);
  });
  it('rejects a non-object body', () => {
    expect(validateEnquiry(null).ok).toBe(false);
    expect(validateEnquiry('hi').ok).toBe(false);
  });
  it('ignores unknown fields', () => {
    expect(validateEnquiry({ ...good, admin: true }).value).not.toHaveProperty('admin');
  });
});
