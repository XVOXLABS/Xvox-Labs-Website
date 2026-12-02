// Shared checks and wording for the website's forms (owner, Dec 2, 2026). They only help the visitor; any server
// applies its own rules again.
export const FORM_TEXT = {
  optional: "(Optional)",
  required: "Required",
};

const EMAIL = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,25}$/;

export const isEmail = (value) => EMAIL.test(String(value).trim());

// A phone number has at least seven digits and only digits, spaces and + ( ) . - characters.
export function isPhone(value) {
  const text = String(value).trim();
  return PHONE.test(text) && text.replace(/\D/g, "").length >= 7;
}

// A full web address with a dot in the host name.
export function isUrl(value) {
  try {
    const url = new URL(String(value).trim());
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}
