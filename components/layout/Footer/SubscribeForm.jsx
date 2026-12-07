"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { subscribe as text } from "@/data/footer";
import { FORMS_ENDPOINT, postForm } from "@/lib/forms";
import { isEmail } from "@/lib/formRules";
import styles from "./Footer.module.css";

// Footer email form. A valid address is sent to the team through /api/forms (the contact form's email service).
// Success is shown only after the server confirms; while sending is switched off the form says it is in demo mode.
export default function SubscribeForm() {
  const [state, setState] = useState("idle"); // "idle" | "invalid" | "sending" | "sent" | "failed" | "demo"
  const sendingRef = useRef(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (sendingRef.current) return;
    const form = e.currentTarget;
    const input = form.elements.namedItem("email");
    if (!isEmail(input.value)) {
      setState("invalid");
      input.focus();
      return;
    }
    sendingRef.current = true;
    setState("sending");
    const result = await postForm(FORMS_ENDPOINT, {
      form: "newsletter",
      email: input.value,
      reference: form.elements.namedItem("reference").value,
      elapsed: Math.round(e.timeStamp - startedAt.current),
    });
    sendingRef.current = false;
    if (result.status === "invalid") {
      setState("invalid");
      input.focus();
      return;
    }
    if (result.status === "sent") form.reset();
    setState(result.status);
  };

  const message = { invalid: text.invalid, sending: text.sending, sent: text.sent, failed: text.failed, demo: text.demoNote }[state] ?? "";

  return (
    <form className={styles.subscribe} noValidate onSubmit={submit} aria-busy={state === "sending" || undefined}>
      <div className={styles.subscribeRow} data-invalid={state === "invalid" ? "true" : undefined}>
        <label htmlFor="footer-email" className="sr-only">{text.label}</label>
        <input id="footer-email" name="email" type="email" autoComplete="email" maxLength={254} required
          placeholder={text.placeholder} aria-invalid={state === "invalid" || undefined} aria-describedby="footer-email-message"
          onChange={() => state !== "sending" && setState("idle")} />
        {/* Spam trap: people never see or reach this field. */}
        <div className="sr-only" aria-hidden="true"><input name="reference" type="text" tabIndex={-1} autoComplete="off" /></div>
        {/* aria-disabled while sending keeps keyboard focus on the button */}
        <button type="submit" aria-label={text.button} aria-disabled={state === "sending" || undefined}>
          <Arrow />
        </button>
      </div>
      <p id="footer-email-message" className={styles.subscribeMessage} data-state={state} role="status">{message}</p>
    </form>
  );
}
