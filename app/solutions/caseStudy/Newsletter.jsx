"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import { subscribe as text } from "@/data/footer";
import { FORMS_ENDPOINT, postForm } from "@/lib/forms";
import { isEmail } from "@/lib/formRules";
import styles from "./caseStudyPage.module.css";

// The site's existing email form (same endpoint, protections and wording as the footer): the address is sent to
// the team through /api/forms. Success shows only after the server confirms; while sending is off the form says
// it is in demo mode.
export default function Newsletter({ label, button }) {
  const [state, setState] = useState("idle"); // idle | invalid | sending | sent | failed | demo
  const sending = useRef(false);
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = performance.now(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const input = form.elements.namedItem("email");
    if (!isEmail(input.value)) { setState("invalid"); input.focus(); return; }
    sending.current = true;
    setState("sending");
    const result = await postForm(FORMS_ENDPOINT, {
      form: "newsletter",
      email: input.value,
      reference: form.elements.namedItem("reference").value,
      elapsed: Math.round(e.timeStamp - startedAt.current),
    });
    sending.current = false;
    if (result.status === "invalid") { setState("invalid"); input.focus(); return; }
    if (result.status === "sent") form.reset();
    setState(result.status);
  };

  const message = { invalid: text.invalid, sending: text.sending, sent: text.sent, failed: text.failed, demo: text.demoNote }[state] ?? "";

  return (
    <form className={styles.sub} noValidate onSubmit={submit} aria-busy={state === "sending" || undefined}>
      <label htmlFor="cs-email">{label}</label>
      <input id="cs-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder={text.placeholder}
        aria-invalid={state === "invalid" || undefined} aria-describedby="cs-email-message" onChange={() => state !== "sending" && setState("idle")} />
      <div className={styles.trap} aria-hidden="true"><input name="reference" type="text" tabIndex={-1} autoComplete="off" /></div>
      <Button type="submit" aria-disabled={state === "sending" || undefined}>{button}</Button>
      <p id="cs-email-message" className={styles.msg} role="status" style={{ flexBasis: "100%", marginBlockStart: 0 }}>{message}</p>
    </form>
  );
}
