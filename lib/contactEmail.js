// Server only: builds the enquiry email and hands it to Resend. Imported by app/api/contact/route.js and
// never by browser code. The API key is read from the environment and never leaves the server.
import { createHash } from "node:crypto";
import { contactEmail as T } from "@/data/contact";

const RESEND_URL = "https://api.resend.com/emails";
const TIMEOUT_MS = 10000;
const ORDER = ["name", "email", "phone", "company", "subject", "interest", "start", "budget", "tools", "about", "path"];

// The form sends only when both are set: the key, and an explicit switch the owner turns on after the
// sending domain is verified in Resend.
export function contactEnabled() {
  return Boolean(process.env.RESEND_API_KEY) && process.env.CONTACT_FORM_ENABLED === "true";
}

export const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function buildEmail(values) {
  const rows = ORDER.filter((name) => values[name]).map((name) => [T.labels[name], values[name]]);
  const text = [T.heading, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", `${T.labels.message}:`, values.message].join("\n");
  const html = [
    `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0f0f0f">`,
    `<h2 style="font-size:18px;margin:0 0 16px">${escape(T.heading)}</h2>`,
    `<table style="border-collapse:collapse">`,
    ...rows.map(([label, value]) => `<tr><th style="text-align:left;vertical-align:top;padding:4px 16px 4px 0;color:#555">${escape(label)}</th><td style="padding:4px 0">${escape(value)}</td></tr>`),
    `</table>`,
    `<h3 style="font-size:15px;margin:20px 0 6px">${escape(T.labels.message)}</h3>`,
    `<p style="margin:0;white-space:pre-wrap">${escape(values.message)}</p>`,
    `</div>`,
  ].join("");
  // CONTACT_FORM_FROM is a temporary test sender (onboarding@resend.dev) for use before the domain is verified.
  const from = process.env.CONTACT_FORM_FROM || T.from;
  // CONTACT_FORM_TO is TEMPORARY, for testing only: the final recipient is T.to. Never set it in production.
  const to = process.env.CONTACT_FORM_TO || T.to;
  return { from, to: [to], reply_to: values.email, subject: `${T.subjectPrefix}${values.subject}`, text, html };
}

export const sendEnquiry = (values) => deliver(buildEmail(values), "contact");

// True only when Resend accepts the email. The same submission sent twice within a day reaches the inbox
// once, because Resend drops a repeat that carries the same idempotency key. Every website form sends through here.
export async function deliver(message, keyPrefix, timeout = TIMEOUT_MS) {
  const body = JSON.stringify(message);
  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `${keyPrefix}-${createHash("sha256").update(body).digest("hex")}`,
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(timeout),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result?.id) return true;
    // Status only: no visitor details and no provider message in the logs.
    console.error("contact: email provider returned status", response.status);
  } catch (error) {
    console.error("contact: email request failed", error?.name);
  }
  return false;
}
