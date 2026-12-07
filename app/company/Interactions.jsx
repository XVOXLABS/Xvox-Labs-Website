"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import { companyText } from "@/data/companyPages";
import { leadForm } from "@/data/site";
import { FORMS_ENDPOINT, postForm } from "@/lib/forms";
import { isEmail } from "@/lib/formRules";
import { savePreference } from "@/lib/preference";
import styles from "./company.module.css";

// Link to /book that saves the topic first (prototype data-pref "About|Path").
export function TopicLink({ href, about, path, children, ...props }) {
  return <Button href={href} onClick={() => savePreference(about, path)} {...props}>{children}</Button>;
}

// Talent waitlist (prototype waitf). A valid email is sent to the team through /api/forms (the contact form's email
// service). Success is shown only after the server confirms; while sending is switched off it says it is in demo mode.
export function WaitlistForm({ labels, options, submitLabel, invalidEmail, note }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(""); // "" | "sent" | "demo"
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const emailRef = useRef(null);
  const doneRef = useRef(null);
  const sendingRef = useRef(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);
  useEffect(() => {
    if (error) emailRef.current?.focus();
  }, [error]);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  if (done) {
    return <p ref={doneRef} tabIndex={-1} role="status" className={styles.done}>{done === "sent" ? companyText.waitlistSent : leadForm.done.demoNote}</p>;
  }

  async function submit(event) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const email = form.elements.namedItem("email").value;
    setFailed(false);
    if (!isEmail(email)) {
      setError(invalidEmail);
      return;
    }
    setError("");
    sendingRef.current = true;
    setSending(true);
    const result = await postForm(FORMS_ENDPOINT, {
      form: "waitlist",
      email,
      interest: form.elements.namedItem("interest").value,
      reference: form.elements.namedItem("reference").value,
      elapsed: Math.round(event.timeStamp - startedAt.current),
    });
    sendingRef.current = false;
    setSending(false);
    if (result.status === "sent" || result.status === "demo") setDone(result.status);
    else if (result.status === "invalid") setError(invalidEmail);
    else setFailed(true);
  }

  return (
    <form className={styles.form} noValidate onSubmit={submit} aria-busy={sending || undefined}>
      <Field id="waitlist-email" label={labels[0]} required error={error}>
        <input ref={emailRef} name="email" type="email" autoComplete="email" maxLength={254} onChange={(e) => error && isEmail(e.target.value) && setError("")} />
      </Field>
      <Field id="waitlist-interest" label={labels[1]} optional>
        <select name="interest">{options.map((text) => <option key={text}>{text}</option>)}</select>
      </Field>
      {/* Spam trap: people never see or reach this field. */}
      <div className="sr-only" aria-hidden="true"><input name="reference" type="text" tabIndex={-1} autoComplete="off" /></div>
      {failed ? <p className={styles.error} role="alert">{companyText.waitlistFailed}</p> : null}
      {/* aria-disabled while sending keeps keyboard focus on the button */}
      <Button type="submit" full className={styles.tall} aria-disabled={sending || undefined}>{sending ? companyText.waitlistSending : submitLabel}</Button>
      <p className={styles.note}>{note}</p>
    </form>
  );
}
