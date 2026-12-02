import { cloneElement, isValidElement } from "react";
import { FORM_TEXT } from "@/lib/formRules";
import styles from "./Field.module.css";

// One form field: label (with * for required or "(Optional)"), the control, and the error below it. The control
// (input, select or textarea) is passed as the only child and receives the id, the error wiring and `required`.
export default function Field({ id, label, required = false, optional = false, error = "", hint = "", className = "", children }) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [children?.props?.["aria-describedby"], hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, { id, "aria-invalid": error ? "true" : undefined, "aria-describedby": describedBy, required: required || undefined })
    : children;
  return (
    <div className={`${styles.field} ${className}`.trim()} data-invalid={error ? "true" : undefined}>
      <label htmlFor={id}>
        {label}
        {required ? <span className={styles.star} aria-hidden="true"> *</span> : null}
        {optional ? <span className={styles.optional}> {FORM_TEXT.optional}</span> : null}
      </label>
      {control}
      {hint ? <p id={hintId} className={styles.hint}>{hint}</p> : null}
      <p id={errorId} className={styles.error} aria-live="polite">{error}</p>
    </div>
  );
}
