/**
 * Masks a phone number for safe logging, keeping only the last 4 digits visible.
 *
 * @param {string|null|undefined} phone - Phone number in any format
 * @returns {string} - Masked phone (e.g. +52******2592)
 */
export function maskPhone(phone) {
  if (!phone || typeof phone !== 'string') {
    return '***';
  }

  const digits = phone.replace(/\D/g, '');

  if (digits.length < 4) {
    return '***';
  }

  const visible = digits.slice(-4);
  const masked = '*'.repeat(digits.length - 4) + visible;

  return phone.trim().startsWith('+') ? `+${masked}` : masked;
}
