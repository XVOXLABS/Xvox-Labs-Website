// Server only: builds the notification email for the website forms other than the contact form and sends it
// through the same Resend sender (lib/contactEmail.js), to the same recipient. Nothing is stored.
import { contactEmail as T } from "@/data/contact";
import { deliver, escape } from "@/lib/contactEmail";

// rows: [label, value] pairs. note: optional [label, text] shown under the table (a long answer).
export function buildNotification({ subject, heading, rows, note, replyTo, attachments }) {
  const shown = rows.filter(([, value]) => value);
  const text = [heading, "", ...shown.map(([label, value]) => `${label}: ${value}`), ...(note ? ["", `${note[0]}:`, note[1]] : [])].join("\n");
  const html = [
    `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0f0f0f">`,
    `<h2 style="font-size:18px;margin:0 0 16px">${escape(heading)}</h2>`,
    `<table style="border-collapse:collapse">`,
    ...shown.map(([label, value]) => `<tr><th style="text-align:left;vertical-align:top;padding:4px 16px 4px 0;color:#555">${escape(label)}</th><td style="padding:4px 0">${escape(value)}</td></tr>`),
    `</table>`,
    ...(note ? [`<h3 style="font-size:15px;margin:20px 0 6px">${escape(note[0])}</h3>`, `<p style="margin:0;white-space:pre-wrap">${escape(note[1])}</p>`] : []),
    `</div>`,
  ].join("");
  // The same temporary test overrides as the contact form: the final sender and recipient are in data/contact.js.
  const from = process.env.CONTACT_FORM_FROM || T.from;
  const to = process.env.CONTACT_FORM_TO || T.to;
  return { from, to: [to], reply_to: replyTo, subject, text, html, ...(attachments ? { attachments } : null) };
}

export const sendNotification = (message, keyPrefix, timeout) => deliver(buildNotification(message), keyPrefix, timeout);
