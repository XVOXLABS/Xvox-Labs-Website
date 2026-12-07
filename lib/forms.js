// The one-field and short website forms that are emailed to the team: footer newsletter, Talent waitlist and
// Safe AI self-check email. Shared by the browser (to help the visitor) and /api/forms (which applies the rules
// again to everything it receives). The contact form keeps its own rules in lib/contact.js.
import { isEmail } from "@/lib/formRules";

export const FORMS_ENDPOINT = "/api/forms";
export const CAREERS_ENDPOINT = "/api/careers";
export const REQUEST_TIMEOUT_MS = 15000;

export const FORM_FIELDS = {
  newsletter: { email: 254 },
  waitlist: { email: 254, interest: 150 },
  selfcheck: { email: 254, score: 2, verdict: 150, package: 150 },
};

const clean = (value, max) => (typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim().slice(0, max) : "");

export function cleanForm(kind, input) {
  return Object.fromEntries(Object.entries(FORM_FIELDS[kind]).map(([name, max]) => [name, clean(input?.[name], max)]));
}

// Names of the fields that are not acceptable.
export function invalidForm(kind, values) {
  const bad = [];
  if (!isEmail(values.email)) bad.push("email");
  if (kind === "selfcheck" && !(/^\d{1,2}$/.test(values.score) && Number(values.score) <= 20)) bad.push("score");
  return bad;
}

// Sends to an endpoint and sorts the answer. "demo": the server has sending switched off, so nothing was sent.
// "invalid": the server rejected fields (names in `invalid`). "failed": anything else, or no answer.
export async function postForm(url, body, { json = true, timeout = REQUEST_TIMEOUT_MS } = {}) {
  try {
    const response = await fetch(url, {
      method: "POST",
      ...(json ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { body }),
      signal: AbortSignal.timeout(timeout),
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && result.ok === true) return { status: "sent" };
    if (response.status === 503) return { status: "demo" };
    if (response.status === 422 && Array.isArray(result.invalid)) return { status: "invalid", invalid: result.invalid };
    return { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
