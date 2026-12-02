"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./Collapsible.module.css";

// A heading that opens and closes the content below it. The heading is the button (the whole row is
// clickable), a chevron on the right turns with the state, and the content is closed on first load.
// While closed the content stays in the page source but is hidden and cannot be focused (inert).
export default function Collapsible({ title, as: Heading = "h4", headingClassName = "", className = "", bodyClassName = "", defaultOpen = false, children }) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  // Overflow is clipped only while the panel is moving, so focus rings of the content are never cut off.
  const [settled, setSettled] = useState(defaultOpen);

  return (
    <div className={className}>
      <Heading className={`${styles.heading} ${headingClassName}`.trim()}>
        <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={`${id}-panel`}
          onClick={() => { setSettled(false); setOpen((value) => !value); }}>
          <span>{title}</span>
          <ChevronDown className={styles.chevron} size={18} aria-hidden="true" focusable="false" />
        </button>
      </Heading>
      <div id={`${id}-panel`} className={styles.panel} data-open={open ? "true" : "false"} data-settled={settled ? "true" : "false"}
        inert={!open} onTransitionEnd={(event) => { if (event.target === event.currentTarget && event.propertyName === "grid-template-rows" && open) setSettled(true); }}>
        <div className={styles.inner}>
          <div className={bodyClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
