// Endpoint for the short website forms: footer newsletter, Talent waitlist and Safe AI self-check email. A valid
// submission is emailed to the team through the same Resend sender as the contact form; nothing is stored.
// Responses carry no provider details. It sends only when the contact form's switch is on (503 otherwise).
import { contactEnabled } from "@/lib/contactEmail";
import { cleanForm, FORM_FIELDS, invalidForm } from "@/lib/forms";
import { sendNotification } from "@/lib/formEmail";
import { clientAddress, createLimiter, looksAutomated, reply, sameSite } from "@/lib/formServer";

export const dynamic = "force-dynamic";

const MAX_BYTES = 5000;
const limited = createLimiter();

const MESSAGES = {
  newsletter: ({ email }) => ({
    subject: "Website newsletter sign-up",
    heading: "New newsletter sign-up from the website",
    rows: [["Email", email]],
  }),
  waitlist: ({ email, interest }) => ({
    subject: "Talent waitlist sign-up",
    heading: "New Talent waitlist sign-up from the website",
    rows: [["Email", email], ["Interested in", interest]],
  }),
  selfcheck: ({ email, score, verdict, package: review }) => ({
    subject: `Safe AI self-check result: ${score}/20`,
    heading: "New Safe AI self-check result from the website",
    rows: [["Email", email], ["Score", `${score} out of 20`], ["Result", verdict], ["Recommended review", review]],
  }),
};

export async function POST(request) {
  try {
    return await handle(request);
  } catch {
    // An unexpected fault gets the same generic answer. Its message could quote a visitor, so it is not logged.
    console.error("forms: unexpected error");
    return reply(500, { ok: false });
  }
}

async function handle(request) {
  if (!contactEnabled()) return reply(503, { ok: false });
  if (!sameSite(request)) return reply(403, { ok: false });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { ok: false });

  let input;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return reply(413, { ok: false });
    input = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false });
  }
  if (!input || typeof input !== "object" || !Object.hasOwn(FORM_FIELDS, input.form)) return reply(400, { ok: false });
  if (looksAutomated(input.reference, input.elapsed)) return reply(400, { ok: false });

  const kind = input.form;
  const values = cleanForm(kind, input);
  const invalid = invalidForm(kind, values);
  if (invalid.length) return reply(422, { ok: false, invalid });

  if (limited(clientAddress(request))) return reply(429, { ok: false });

  const sent = await sendNotification({ ...MESSAGES[kind](values), replyTo: values.email }, kind);
  return sent ? reply(200, { ok: true }) : reply(502, { ok: false });
}
