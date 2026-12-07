// Careers application endpoint. A valid application (multipart form with the resume file) is emailed to the team
// through the same Resend sender as the contact form, with the resume attached. Nothing is stored. Responses carry
// no provider details. It sends only when the contact form's switch is on (503 otherwise).
import { RESUME_MAX_BYTES, RESUME_TYPES, applicationRoles } from "@/data/careers";
import { contactEnabled } from "@/lib/contactEmail";
import { sendNotification } from "@/lib/formEmail";
import { isEmail, isPhone, isUrl } from "@/lib/formRules";
import { clientAddress, createLimiter, looksAutomated, reply, sameSite } from "@/lib/formServer";

export const dynamic = "force-dynamic";

// Hosting limits a request body to about 4.5 MB, so the resume limit (data/careers.js) leaves room for the fields.
const MAX_REQUEST_BYTES = RESUME_MAX_BYTES + 200 * 1024;
const SEND_TIMEOUT_MS = 25000;
const LIMITS = { name: 100, email: 254, phone: 40, link: 300, introduction: 1000 };
const limited = createLimiter();

// The first bytes of each allowed file type, so a renamed file of another kind is refused.
const SIGNATURES = { ".pdf": [0x25, 0x50, 0x44, 0x46], ".docx": [0x50, 0x4b, 0x03, 0x04], ".doc": [0xd0, 0xcf, 0x11, 0xe0] };

const clean = (value, max) => (typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim().slice(0, max) : "");
const cleanText = (value, max) => (typeof value === "string" ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, max) : "");

export async function POST(request) {
  try {
    return await handle(request);
  } catch {
    // An unexpected fault gets the same generic answer. Its message could quote a visitor, so it is not logged.
    console.error("careers: unexpected error");
    return reply(500, { ok: false });
  }
}

async function handle(request) {
  if (!contactEnabled()) return reply(503, { ok: false });
  if (!sameSite(request)) return reply(403, { ok: false });
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return reply(415, { ok: false });
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return reply(413, { ok: false });

  let data;
  try {
    data = await request.formData();
  } catch {
    return reply(400, { ok: false });
  }
  if (looksAutomated(data.get("reference"), data.get("elapsed"))) return reply(400, { ok: false });

  const role = clean(data.get("role"), 100);
  const name = clean(data.get("name"), LIMITS.name);
  const email = clean(data.get("email"), LIMITS.email);
  const phone = clean(data.get("phone"), LIMITS.phone);
  const link = clean(data.get("link"), LIMITS.link);
  const introduction = cleanText(data.get("introduction"), LIMITS.introduction);
  const file = data.get("resume");

  const invalid = [];
  if (!applicationRoles.includes(role)) invalid.push("role");
  if (!name) invalid.push("name");
  if (!isEmail(email)) invalid.push("email");
  if (!isPhone(phone)) invalid.push("phone");
  if (link && !isUrl(link)) invalid.push("link");
  if (!introduction) invalid.push("intro");

  let attachment = null;
  if (!(file instanceof File) || !file.size) invalid.push("resume");
  else {
    const extension = RESUME_TYPES.find((type) => file.name.toLowerCase().endsWith(type));
    if (!extension || file.size > RESUME_MAX_BYTES) invalid.push("resume");
    else {
      const bytes = Buffer.from(await file.arrayBuffer());
      if (!SIGNATURES[extension].every((byte, i) => bytes[i] === byte)) invalid.push("resume");
      else {
        // Only the file's own name, without any folder, is kept.
        const filename = file.name.split(/[\\/]/).pop().replace(/[\u0000-\u001F\u007F"<>:*?|]+/g, "_").slice(-100);
        attachment = { filename, content: bytes.toString("base64") };
      }
    }
  }
  if (invalid.length) return reply(422, { ok: false, invalid });

  if (limited(clientAddress(request))) return reply(429, { ok: false });

  const sent = await sendNotification({
    subject: `Job application: ${role}, ${name}`,
    heading: "New job application from the website",
    rows: [["Role", role], ["Name", name], ["Email", email], ["Phone", phone], ["Link", link], ["Resume", attachment.filename]],
    note: ["Short introduction", introduction],
    replyTo: email,
    attachments: [attachment],
  }, "careers", SEND_TIMEOUT_MS);
  return sent ? reply(200, { ok: true }) : reply(502, { ok: false });
}
