/** DexCentral password rules — keep in sync with backend `utils/passwordPolicy.js`. */
export const PASSWORD_POLICY_DESCRIPTION =
  'At least 8 characters, including uppercase, lowercase, a number, and a special character.';

export function isPasswordCompliant(password) {
  if (typeof password !== 'string' || password.length < 8) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) return false;
  return true;
}
