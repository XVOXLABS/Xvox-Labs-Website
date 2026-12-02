"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { subscribe as text } from "@/data/footer";
import { isEmail } from "@/lib/formRules";
import styles from "./Footer.module.css";

// Footer email form. There is no subscription service: it checks the address, sends and stores nothing,
// and says so. Connect it to a real service before wording it as a successful subscription.
export default function SubscribeForm() {
  const [state, setState] = useState("idle"); // "idle" | "invalid" | "demo"

  const submit = (e) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("email");
    const valid = isEmail(input.value);
    setState(valid ? "demo" : "invalid");
    if (!valid) input.focus();
  };

  return (
    <form className={styles.subscribe} noValidate onSubmit={submit}>
      <div className={styles.subscribeRow} data-invalid={state === "invalid" ? "true" : undefined}>
        <label htmlFor="footer-email" className="sr-only">{text.label}</label>
        <input id="footer-email" name="email" type="email" autoComplete="email" maxLength={254} required
          placeholder={text.placeholder} aria-invalid={state === "invalid" || undefined} aria-describedby="footer-email-message"
          onChange={() => setState("idle")} />
        <button type="submit" aria-label={text.button}>
          <Arrow />
        </button>
      </div>
      <p id="footer-email-message" className={styles.subscribeMessage} data-state={state} role="status">
        {state === "invalid" ? text.invalid : state === "demo" ? text.demoNote : ""}
      </p>
    </form>
  );
}
