import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import HugBlock from "./HugBlock";
import styles from "./SectionHeader.module.css";

// Section headers, as in the Artifacts prototype:
//   layout "stack"   page header (.ph1) and section heading (head()): label, heading, lead, actions.
// Section headings (level 2 with a label, "stack" or "row") use two columns (owner, Dec 1, 2026): the label at
// the left edge, the heading block at the right edge; stacked on phones. split={false} keeps one column where
// the heading shares its row with other content.
//   layout "center"  the same, centred.
//   layout "row"     homepage head2().
//   layout "side"    heading on the left, action on the right, bottom aligned (.related-h, .twocol).
//   layout "closing" the closing call to action (.closing): top line, centred, large heading.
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
  split = true,
  className = "",
}) {
  const Heading = `h${level}`;
  const columns = split && Boolean(eyebrow) && level === 2 && (layout === "stack" || layout === "row");
  const Main = columns ? HugBlock : "div";
  return (
    <header className={`${styles.header} ${columns ? styles.split : styles[layout]} ${className}`.trim()} data-page-head={pageHead ? "" : undefined}>
      {eyebrow ? <div className={styles.eyebrow}>{eyebrow}</div> : null}
      <Main className={styles.main}>
        <div className={styles.text}>
          <Heading className={`${styles.title} ${styles[size]}`}>
            {reveal && typeof title === "string" ? <RevealWords text={title} /> : title}
          </Heading>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
        </div>
        {action ? <div className={styles.action}>{action}</div> : null}
      </Main>
    </header>
  );
}
