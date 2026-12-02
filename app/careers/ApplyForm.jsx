"use client";

import { FileText, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import { RESUME_TYPES, applicationRoles, applyForm as T } from "@/data/careers";
import { fill } from "@/lib/content";
import { buildApplication, fileSize, validateApplication } from "@/lib/careersForm";
import { FORM_TEXT } from "@/lib/formRules";
import styles from "./careers.module.css";

const EMPTY = { name: "", email: "", phone: "", link: "", intro: "" };
const SPACES = /\s+/;

// The application form. There is no application service yet, so a valid form shows a demo-mode message
// and nothing is sent, stored or uploaded.
export default function ApplyForm({ role, onClose }) {
  const [values, setValues] = useState({ ...EMPTY, role: role?.title ?? "" });
  const [application, setApplication] = useState(null);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);
  const formRef = useRef(null);

  // After a valid submit the confirmation replaces the form: the focus moves to its button.
  useEffect(() => {
    if (done) document.querySelector("dialog[open] [data-autofocus]")?.focus();
  }, [done]);

  // A field's error goes away as soon as the field is corrected.
  const set = (key) => (event) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (errors[key] && !validateApplication({ ...next, file: file ?? new File([""], "resume.pdf") })[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };
  const take = (next) => {
    setFile(next ?? null);
    if (errors.resume) setErrors((current) => ({ ...current, resume: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validateApplication({ ...values, file });
    setErrors(found);
    const first = ["role", "name", "email", "phone", "resume", "link", "intro"].find((key) => found[key]);
    if (first) {
      const target = first === "resume" ? fileRef.current : formRef.current.elements.namedItem(first);
      target?.focus();
      return;
    }
    setApplication(buildApplication({ ...values, file }));
    setDone(true);
  };

  const title = values.role || T.general;

  if (done) {
    return (
      <div className={styles.panel}>
        <button type="button" className={styles.close} aria-label={T.close} onClick={onClose}><X size={16} strokeWidth={2} aria-hidden="true" focusable="false" /></button>
        <p className={styles.kicker}>{T.kicker}</p>
        <h2 id="apply-title" className={styles.dialogTitle}>{title}</h2>
        <div className={styles.done} role="status">
          <p className={styles.doneTitle}>{fill(T.doneTitle, { name: application.name.split(SPACES)[0] })}</p>
          <p className={styles.doneText}>{fill(T.doneRole, { role: application.role })}</p>
          <p className={styles.doneText}>{T.doneText}</p>
          <Button variant="secondary" onClick={onClose} data-autofocus="">{T.doneClose}</Button>
        </div>
      </div>
    );
  }

  const invalid = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} className={styles.panel} noValidate onSubmit={submit}>
      <button type="button" className={styles.close} aria-label={T.close} onClick={onClose}><X size={16} strokeWidth={2} aria-hidden="true" focusable="false" /></button>
      <p className={styles.kicker}>{T.kicker}</p>
      <h2 id="apply-title" className={styles.dialogTitle}>{title}</h2>

      <div className={styles.fields}>
        <Field id="apply-role" label={T.role} required error={errors.role}>
          <select name="role" value={values.role} onChange={set("role")}>
            <option value="">{T.rolePlaceholder}</option>
            {applicationRoles.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </Field>
        <Field id="apply-name" label={T.name} required error={errors.name}>
          <input name="name" type="text" autoComplete="name" maxLength={100} value={values.name} onChange={set("name")} data-autofocus="" />
        </Field>
        <div className={styles.pair}>
          <Field id="apply-email" label={T.email} required error={errors.email}>
            <input name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} value={values.email} onChange={set("email")} />
          </Field>
          <Field id="apply-phone" label={T.phone} required error={errors.phone}>
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} value={values.phone} onChange={set("phone")} />
          </Field>
        </div>

        <div className={styles.resumeField} data-invalid={errors.resume ? "true" : undefined}>
          <span id="apply-resume-label" className={styles.label}>{T.resume}<span className={styles.star} aria-hidden="true"> *</span></span>
          <input ref={fileRef} id="apply-resume" name="resume" type="file" accept={RESUME_TYPES.join(",")} className={styles.fileInput} required
            aria-labelledby="apply-resume-label" aria-invalid={errors.resume ? "true" : undefined} aria-describedby="apply-resume-hint apply-resume-error"
            onChange={(event) => take(event.target.files?.[0])} />
          {file ? (
            <div className={styles.fileBox}>
              <FileText size={20} strokeWidth={1.8} aria-hidden="true" focusable="false" />
              <span className={styles.fileName}><b>{file.name}</b><small>{fileSize(file.size)}</small></span>
              <button type="button" className={styles.fileAction} onClick={() => fileRef.current?.click()}>{T.resumeChange}</button>
              <button type="button" className={styles.fileRemove} aria-label={T.resumeRemove} onClick={() => { take(null); if (fileRef.current) fileRef.current.value = ""; }}><X size={16} strokeWidth={2} aria-hidden="true" focusable="false" /></button>
            </div>
          ) : (
            <label htmlFor="apply-resume" className={styles.drop} data-dragging={dragging ? "true" : undefined}
              onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)}
              onDrop={(event) => { event.preventDefault(); setDragging(false); take(event.dataTransfer.files?.[0]); }}>
              <Upload size={20} strokeWidth={1.8} aria-hidden="true" focusable="false" />
              <span><b>{T.resumeTitle}</b><small id="apply-resume-hint">{T.resumeHint}</small></span>
            </label>
          )}
          <p id="apply-resume-error" className={styles.error} aria-live="polite">{errors.resume}</p>
        </div>

        <Field id="apply-link" label={T.link} optional error={errors.link}>
          <input name="link" type="url" inputMode="url" autoComplete="url" placeholder="https://" maxLength={300} value={values.link} onChange={set("link")} />
        </Field>
        <Field id="apply-intro" label={T.intro} required error={errors.intro}>
          <textarea name="intro" rows={4} maxLength={1000} placeholder={T.introPlaceholder} value={values.intro} onChange={set("intro")} />
        </Field>
      </div>

      <div className={styles.actions}>
        <Button type="submit" arrow>{T.submit}</Button>
        <p className={styles.summary} role="alert">{invalid ? T.summary : ""}</p>
      </div>
      <p className={styles.requiredNote}>{FORM_TEXT.required} *</p>
    </form>
  );
}
