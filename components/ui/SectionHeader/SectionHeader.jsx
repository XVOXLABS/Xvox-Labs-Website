import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import styles from "./SectionHeader.module.css";

// Section headers:
//   layout "stack"   page header and section heading: heading, lead, actions.
//   layout "center"  the same, centred.
//   layout "row"     homepage section heading.
//   layout "side"    heading on the left, action on the right, bottom aligned.
//   layout "closing" the closing call to action: top line, centred.
// Design refinement (owner, Dec 8, 2026): section headings (level 2) show no small label unless keepLabel is
// set, sit at the left edge, and put their action at the right. The former two-column layout (HugBlock.jsx) is
// kept in the folder until the new design is approved.
// level sets the heading element so the page keeps a correct outline; size sets the look.
export default function SectionHeader({
  layout = "stack",
  level = 2,
  size = "h1",
  eyebrow,
  title,
  lead,
  action,
  reveal = level === 1 || layout === "closing",
  pageHead = level === 1 && layout === "stack",
  keepLabel = false,
  className = "",
}) {
  const Heading = `h${level}`;
  const section = level === 2 && (layout === "stack" || layout === "row");
  const label = level !== 2 || keepLabel ? eyebrow : null;
  return (
    <header className={`${styles.header} ${styles[layout] ?? ""} ${section && action ? styles.withAction : ""} ${className}`.trim()} data-page-head={pageHead ? "" : undefined}>
      {label ? <div className={styles.eyebrow}>{label}</div> : null}
      <div className={styles.main}>
        <div className={styles.text}>
          <Heading className={`${styles.title} ${styles[size]}`}>
            {reveal && typeof title === "string" ? <RevealWords text={title} /> : title}
          </Heading>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
        </div>
        {action ? <div className={styles.action}>{action}</div> : null}
      </div>
    </header>
  );
}
