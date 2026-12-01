"use client";

import Button from "@/components/ui/Button/Button";
import { contactPopup as text } from "@/data/contact";
import { VOX_HREF } from "@/lib/actions";
import styles from "./ContactPanels.module.css";

// The contact design (owner's designs, Dec 1, 2026), shared by the contact popup, the homepage contact
// section and the contact page: a grey frame with the introduction on the left and the form (children) on
// the right, stacked below 861px. `onAskVox` replaces the Vox button's default action; `close` is the
// popup's close button.
export default function ContactPanels({ title, titleId, level = 2, onAskVox, close, className = "", scrollClassName = "", children }) {
  const Title = `h${level}`;
  return (
    <div className={`${styles.frame} ${className}`.trim()}>
      {close}
      <div className={`${styles.columns} ${scrollClassName}`.trim()}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <Title id={titleId} className={styles.title}>{title}</Title>
          <p className={styles.lead}>{text.lead}</p>
          <ol className={styles.steps}>
            {text.steps.map((step, i) => (
              <li key={step}><span aria-hidden="true">{i + 1}</span>{step}</li>
            ))}
          </ol>
          <div className={styles.vox}>
            <p>{text.voxNote}</p>
            <Button href={onAskVox ? undefined : VOX_HREF} onClick={onAskVox} variant="secondary" className={styles.voxButton} arrow>
              <span className={styles.wide}>{text.voxButton}</span>
              <span className={styles.phone}>{text.voxButtonPhone}</span>
            </Button>
          </div>
        </div>
        <div className={styles.panel}>{children}</div>
      </div>
    </div>
  );
}
