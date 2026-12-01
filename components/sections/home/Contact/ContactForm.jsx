"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button/Button";
import { contactForm, contactPopup } from "@/data/contact";
import { leadForm } from "@/data/site";
import { CONTACT_ENDPOINT, FIELD_LIMITS, cleanContact, invalidFields } from "@/lib/contact";
import { fill } from "@/lib/content";
import { clearPreference, PREFERENCE_EVENT, readPreference } from "@/lib/preference";
import styles from "./ContactForm.module.css";
import { PURCHASE_ENABLED } from "@/lib/commerce";

const REQUEST_TIMEOUT_MS = 15000;

function subscribeToPreference(onChange) {
  window.addEventListener(PREFERENCE_EVENT, onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener(PREFERENCE_EVENT, onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

// A serialized snapshot stays stable even though readPreference parses a fresh object.
function getPreferenceSnapshot() {
  return JSON.stringify(readPreference());
}

function getServerSnapshot() {
  return null;
}

function Field({ id, label, optional, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}{optional ? <> <span>{optional}</span></> : null}</label>
      {children}
    </div>
  );
}

// The contact form (homepage, /book and the contact popup, each with its own id prefix). It emails the team through the server when sending is switched
// on; otherwise it stays a demo that sends and stores nothing, and says so. Success is shown only after
// the server confirms that the email was accepted.
export default function ContactForm({
  labels, interestDefault, interestGroups, budgetOptions, startOptions, toolsPlaceholder, submitLabel, note,
  idPrefix = "home-contact", onSent,
  // "popup": the contact popup (owner's designs): no Subject field (the subject is the topic, or the title) and
  // the topic shown as one badge. useTopic = false ignores a saved topic.
  popup = false, useTopic = true, fallbackSubject = "",
}) {
  const id = (name) => `${idPrefix}-${name}`;
  const errorId = id("error");
  const snapshot = useSyncExternalStore(subscribeToPreference, getPreferenceSnapshot, getServerSnapshot);
  const preference = JSON.parse(snapshot);
  const about = useTopic && typeof preference?.about === "string" ? preference.about : "";
  const path = useTopic && typeof preference?.path === "string" ? preference.path : "";
  // The popup names the button's own subject where the saved "about" is only the page it was on.
  const topicLabel = popup && about && typeof preference?.label === "string" ? preference.label : about;
  const [invalid, setInvalid] = useState([]);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const [live, setLive] = useState(null);
  // null until the visitor types: the subject then follows the saved topic.
  const [typedSubject, setTypedSubject] = useState(null);
  const [confirmedName, setConfirmedName] = useState("");
  const formRef = useRef(null);
  const confirmationRef = useRef(null);
  const sendingRef = useRef(false);
  const startedAt = useRef(0);
  const subject = typedSubject ?? about.slice(0, FIELD_LIMITS.subject);

  useEffect(() => {
    startedAt.current = performance.now();
    let current = true;
    // If the check itself fails, the form tries to send and reports a failure if it cannot.
    fetch(CONTACT_ENDPOINT, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("status"))))
      .then((result) => current && setLive(result.enabled === true))
      .catch(() => current && setLive(true));
    return () => {
      current = false;
    };
  }, []);

  useEffect(() => {
    if (invalid.length) formRef.current?.elements.namedItem(invalid[0])?.focus();
  }, [invalid]);

  useEffect(() => {
    if (confirmedName) confirmationRef.current?.focus();
  }, [confirmedName]);

  async function submit(event) {
    event.preventDefault();
    if (sendingRef.current || live === null) return;
    const form = event.currentTarget;
    // Time on the form, from the submit event's page-relative timestamp.
    const elapsed = Math.round(event.timeStamp - startedAt.current);
    const entered = Object.fromEntries(new FormData(form));
    const values = cleanContact({
      ...entered,
      ...(popup ? { subject: topicLabel || fallbackSubject } : null),
      about,
      path: path === leadForm.preference.notSure ? "" : path,
    });
    const missing = invalidFields(values);

    setFailed(false);
    setInvalid(missing);
    if (missing.length) return;
    if (!live) {
      setConfirmedName(values.name);
      onSent?.();
      return;
    }

    sendingRef.current = true;
    setSending(true);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, reference: entered.reference, elapsed }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        setConfirmedName(values.name);
        onSent?.();
      } else if (response.status === 422 && result.invalid?.length) setInvalid(result.invalid);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  function clearTopic() {
    formRef.current.elements.namedItem("name").focus();
    clearPreference();
  }

  function errorProps(name) {
    const hasError = invalid.includes(name);
    return { "aria-invalid": hasError || undefined, "aria-describedby": hasError ? errorId : undefined };
  }

  // Optional fields are marked in muted text after the label (phone) or by their group heading.
  const placeholder = (name) => contactPopup.placeholders[name];
  const plain = (label = "") => label.replace(/\s*\(optional\)$/, "");

  function requiredInput(name, autoComplete, type = "text", extra = {}) {
    return (
      <Field id={id(name)} label={labels[name] ?? contactForm.labels[name]}>
        <input
          id={id(name)}
          name={name}
          type={type}
          autoComplete={autoComplete}
          maxLength={FIELD_LIMITS[name]}
          placeholder={placeholder(name)}
          required
          {...errorProps(name)}
          {...extra}
        />
      </Field>
    );
  }

  if (confirmedName) {
    return (
      <div
        className={styles.confirmation}
        role="group"
        aria-labelledby={id("confirmation")}
        aria-describedby={id("confirmation-note")}
        tabIndex={-1}
        ref={confirmationRef}
      >
        <strong id={id("confirmation")}>{fill(contactForm.success.heading, { name: confirmedName })}</strong>
        <p id={id("confirmation-note")}>{live ? contactForm.success.body : leadForm.done.demoNote}</p>
      </div>
    );
  }

  const phone = (
    <Field id={id("phone")} label={plain(contactForm.labels.phone)} optional={contactPopup.optional}>
      <input id={id("phone")} name="phone" type="tel" autoComplete="tel" maxLength={FIELD_LIMITS.phone} placeholder={placeholder("phone")} />
    </Field>
  );
  const interest = (
    <Field id={id("interest")} label={plain(labels.interest)}>
      <select id={id("interest")} name="interest">
        <option>{interestDefault}</option>
        {interestGroups.map(({ label, options }) => (
          <optgroup key={label} label={label}>
            {options.map((option) => <option key={option}>{option}</option>)}
          </optgroup>
        ))}
      </select>
    </Field>
  );
  const budget = PURCHASE_ENABLED ? (
    <Field id={id("budget")} label={plain(labels.budget)}>
      <select id={id("budget")} name="budget">
        {budgetOptions.map((option) => <option key={option}>{option}</option>)}
      </select>
    </Field>
  ) : null;
  const start = (
    <Field id={id("start")} label={plain(labels.start)}>
      <select id={id("start")} name="start">
        {startOptions.map((option) => <option key={option}>{option}</option>)}
      </select>
    </Field>
  );
  const tools = (
    <Field id={id("tools")} label={plain(labels.tools)}>
      <input id={id("tools")} name="tools" maxLength={FIELD_LIMITS.tools} placeholder={toolsPlaceholder} />
    </Field>
  );
  const message = (
    <Field id={id("message")} label={labels.message}>
      <textarea id={id("message")} name="message" rows={3} maxLength={FIELD_LIMITS.message} placeholder={placeholder("message")} required {...errorProps("message")} />
    </Field>
  );

  return (
    <form className={styles.form} ref={formRef} onSubmit={submit} aria-busy={sending || undefined} noValidate>
      {about && popup ? <p className={styles.about}>{fill(leadForm.preference.about, { about: topicLabel })}</p> : null}
      {about && !popup ? (
        <div className={styles.topic}>
          <span className={styles.about}>{fill(leadForm.preference.about, { about })}</span>
          {path && path !== leadForm.preference.notSure ? <span>{fill(leadForm.preference.path, { path })}</span> : null}
          <button type="button" onClick={clearTopic}>{leadForm.preference.clear}</button>
        </div>
      ) : null}
      <div className={styles.pair}>
        {requiredInput("name", "name")}
        {requiredInput("email", "email", "email")}
      </div>
      <div className={styles.pair}>
        {requiredInput("company", "organization")}
        {phone}
      </div>
      {popup ? null : requiredInput("subject", "off", "text", { value: subject, onChange: (event) => setTypedSubject(event.target.value) })}
      {message}
      <div className={styles.more} role="group" aria-labelledby={id("more")}>
        <p id={id("more")} className={styles.moreTitle}>{contactPopup.moreTitle} <span>{contactPopup.optional}</span></p>
        <div className={styles.pair}>
          {interest}
          {start}
        </div>
        {budget}
        {tools}
      </div>
      {/* Spam trap: people never see or reach this field. */}
      <div className={styles.trap} aria-hidden="true">
        <input name="reference" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p id={errorId} className={styles.error} role="alert">{invalid.length ? contactForm.invalid : failed ? contactForm.failed : ""}</p>
      {/* aria-disabled while sending keeps keyboard focus on the button */}
      <Button type="submit" variant="accent" full arrow className={styles.submit} disabled={snapshot === null || live === null} aria-disabled={sending || undefined}>
        {sending ? contactForm.sending : submitLabel}
      </Button>
      {live === false ? <p className={styles.note}>{note}</p> : null}
    </form>
  );
}
