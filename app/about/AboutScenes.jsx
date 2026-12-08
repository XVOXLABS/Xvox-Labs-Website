import styles from "./aboutScenes.module.css";

// Three small drawings joined by one line: operations made simple, a product built, an experience designed.
const DRAWINGS = {
  // Tangled steps settle into one ordered list
  operations: (
    <>
      <rect className={styles.panel} x="52" y="58" width="136" height="124" rx="16" />
      {[0, 1, 2].map((i) => (
        <g key={i} className={styles.row} style={{ "--i": i }}>
          <circle className={styles.accent} cx="76" cy={86 + i * 34} r="9" />
          <path className={styles.tick} d={`M72 ${86 + i * 34}l3 3 5-6`} />
          <rect className={styles.bar} x="94" y={80 + i * 34} width={[74, 58, 68][i]} height="12" rx="6" />
        </g>
      ))}
    </>
  ),
  // A website window with its phone view
  products: (
    <>
      <rect className={styles.panel} x="42" y="62" width="140" height="108" rx="14" />
      <path className={styles.rule} d="M42 84H182" />
      <circle className={styles.dot} cx="56" cy="73" r="3" />
      <circle className={styles.dot} cx="67" cy="73" r="3" />
      <circle className={styles.dot} cx="78" cy="73" r="3" />
      <rect className={styles.bar} x="56" y="98" width="62" height="9" rx="4.5" />
      <rect className={styles.soft} x="56" y="113" width="46" height="7" rx="3.5" />
      <rect className={styles.accent} x="56" y="132" width="40" height="16" rx="6" />
      <rect className={styles.soft} x="126" y="98" width="42" height="50" rx="8" />
      <g className={styles.float}>
        <rect className={styles.panel} x="150" y="108" width="52" height="92" rx="12" />
        <rect className={styles.soft} x="158" y="122" width="36" height="30" rx="6" />
        <rect className={styles.bar} x="158" y="160" width="30" height="6" rx="3" />
        <rect className={styles.accent} x="158" y="174" width="36" height="12" rx="5" />
      </g>
    </>
  ),
  // Type, shape and colour on a canvas, with the cursor still at work
  experiences: (
    <>
      <circle className={`${styles.accent} ${styles.float}`} cx="96" cy="96" r="36" />
      <rect className={`${styles.ink} ${styles.float}`} style={{ "--i": 1 }} x="120" y="104" width="68" height="68" rx="16" />
      <g className={styles.float} style={{ "--i": 2 }}>
        <rect className={styles.panel} x="56" y="128" width="68" height="52" rx="12" />
        <text className={styles.type} x="90" y="165" textAnchor="middle">Aa</text>
      </g>
      <path className={styles.cursor} d="M168 72v30l8-7 6 13 8-4-6-13h12z" />
    </>
  ),
};

export default function AboutScenes({ pillars }) {
  return (
    <ul className={styles.scenes} data-visual="about">
      {pillars.map(({ id, label }, i) => (
        <li key={id} style={{ "--i": i }}>
          <svg viewBox="0 0 240 240" aria-hidden="true">
            <circle className={styles.stage} cx="120" cy="120" r="112" />
            {DRAWINGS[id]}
          </svg>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
