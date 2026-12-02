"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import { leadForm } from "@/data/site";
import { isEmail } from "@/lib/formRules";
import { savePreference } from "@/lib/preference";
import styles from "./company.module.css";

// Link to /book that saves the topic first (prototype data-pref "About|Path").
export function TopicLink({ href, about, path, children, ...props }) {
  return <Button href={href} onClick={() => savePreference(about, path)} {...props}>{children}</Button>;
}

// Talent waitlist (prototype waitf). Demo mode: nothing is sent or stored, and the confirmation says so.
export function WaitlistForm({ labels, options, submitLabel, invalidEmail, note }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const emailRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => {
    if (error) emailRef.current?.focus();
  }, [error]);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  if (done) {
    return <p ref={doneRef} tabIndex={-1} role="status" className={styles.done}>{leadForm.done.demoNote}</p>;
  }
  return (
    <form className={styles.form} noValidate onSubmit={(e) => {
      e.preventDefault();
      if (!isEmail(e.currentTarget.elements.namedItem("email").value)) {
        setError(invalidEmail);
        return;
      }
      setError("");
      setDone(true);
    }}>
      <Field id="waitlist-email" label={labels[0]} required error={error}>
        <input ref={emailRef} name="email" type="email" autoComplete="email" maxLength={254} onChange={(e) => error && isEmail(e.target.value) && setError("")} />
      </Field>
      <Field id="waitlist-interest" label={labels[1]} optional>
        <select name="interest">{options.map((text) => <option key={text}>{text}</option>)}</select>
      </Field>
      <Button type="submit" full className={styles.tall}>{submitLabel}</Button>
      <p className={styles.note}>{note}</p>
    </form>
  );
}
