"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import Button from "@/components/ui/Button/Button";
import styles from "./caseStudyPage.module.css";

// Brand marks are drawn here because lucide-react has no brand icons (same approach as the footer social links).
const LINKEDIN = "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";
const X = "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z";

function Mark({ d }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d={d} /></svg>;
}

// Share buttons use this page's own address. Nothing is sent from the site.
export default function Share({ text, title }) {
  const [message, setMessage] = useState("");
  const open = (base) => window.open(base, "_blank", "noopener,noreferrer");
  const url = () => encodeURIComponent(window.location.href);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage(text.copied);
    } catch {
      setMessage(text.failed);
    }
  };

  return (
    <>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${url()}`)}><Mark d={LINKEDIN} />{text.linkedin}</Button>
        <Button variant="secondary" onClick={() => open(`https://twitter.com/intent/tweet?url=${url()}&text=${encodeURIComponent(title)}`)}><Mark d={X} />{text.x}</Button>
        <Button variant="secondary" onClick={copy}><Link2 size={16} strokeWidth={2} aria-hidden="true" />{text.copy}</Button>
      </div>
      <p className={styles.msg} role="status">{message}</p>
    </>
  );
}
