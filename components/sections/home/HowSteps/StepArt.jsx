import styles from "./HowSteps.module.css";

// Line illustrations for the four steps (owner's design, Dec 1, 2026): ink outlines, grey lines and orange
// highlights, drawn in one 344 x 307 frame so they share a scale. Colours come from the site tokens.
const ART = {
  audit: () => (
    <>
      <rect className={styles.outline} x="39" y="89" width="35" height="35" rx="7" />
      <rect className={styles.grey} x="86" y="99" width="146" height="14" rx="7" />
      <rect className={styles.outline} x="65" y="139" width="35" height="35" rx="7" />
      <rect className={styles.grey} x="111" y="149" width="108" height="14" rx="7" />
      <circle className={styles.orange} cx="104" cy="204" r="15" />
      <rect className={styles.orange} x="131" y="197" width="86" height="14" rx="7" />
    </>
  ),
  build: () => (
    <>
      <rect className={styles.outline} x="132" y="87" width="79" height="40" rx="8" />
      <rect className={styles.outline} x="106" y="137" width="132" height="39" rx="8" />
      <rect className={styles.orange} x="81" y="186" width="181" height="36" rx="8" />
    </>
  ),
  live: (label) => (
    <>
      <rect className={styles.orange} x="105" y="97" width="134" height="72" rx="36" />
      <circle className={styles.white} cx="203" cy="133" r="28" />
      <text className={styles.toggleLabel} x="172" y="206" textAnchor="middle">{label}</text>
    </>
  ),
  support: () => (
    <>
      <rect className={styles.outline} x="100" y="66" width="142" height="176" rx="15" />
      <rect className={styles.ink} x="121" y="90" width="81" height="8" rx="4" />
      <rect className={styles.grey} x="121" y="110" width="100" height="8" rx="4" />
      <rect className={styles.grey} x="121" y="129" width="70" height="8" rx="4" />
      <rect className={styles.grey} x="121" y="149" width="90" height="8" rx="4" />
      <circle className={styles.orange} cx="233" cy="233" r="23.5" />
      <path className={styles.tick} d="M225 233l6 6 11-12" />
    </>
  ),
};

export default function StepArt({ kind, label }) {
  return (
    <svg viewBox="0 0 344 307" aria-hidden="true">
      {ART[kind](label)}
    </svg>
  );
}
