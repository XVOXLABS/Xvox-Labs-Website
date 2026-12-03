import styles from "./blog.module.css";

// Line drawings for the article pictures: grey outlines with one orange accent, on a quiet dotted panel.
// All are drawn in a 100 x 60 frame with constant-width strokes and are decorative.
const DRAWINGS = {
  share: (
    <>
      <circle className={styles.stroke} cx="14" cy="30" r="7" />
      <circle className={styles.stroke} cx="86" cy="12" r="7" />
      <circle className={styles.stroke} cx="86" cy="48" r="7" />
      <path className={styles.stroke} d="M20.5 27.5L79.5 14.5M20.5 32.5L79.5 45.5" />
      <circle className={styles.accent} cx="86" cy="12" r="2.6" />
    </>
  ),
  bars: (
    <>
      <rect className={styles.stroke} x="16" y="38" width="10" height="14" rx="2" />
      <rect className={styles.stroke} x="35" y="30" width="10" height="22" rx="2" />
      <rect className={styles.stroke} x="54" y="22" width="10" height="30" rx="2" />
      <rect className={styles.accent} x="73" y="8" width="11" height="44" rx="2" />
    </>
  ),
  target: (
    <>
      <circle className={styles.stroke} cx="50" cy="30" r="25" />
      <circle className={styles.stroke} cx="50" cy="30" r="14" />
      <circle className={styles.stroke} cx="50" cy="30" r="5" />
      <circle className={styles.accent} cx="70" cy="11" r="3.6" />
    </>
  ),
  pills: (
    <>
      <rect className={styles.stroke} x="24" y="12" width="36" height="15" rx="7.5" />
      <rect className={styles.stroke} x="42" y="32" width="36" height="15" rx="7.5" />
      <circle className={styles.accent} cx="69" cy="39.5" r="3" />
    </>
  ),
  boxes: (
    <>
      <rect className={styles.stroke} x="14" y="20" width="20" height="20" rx="5" />
      <rect className={styles.stroke} x="40" y="20" width="20" height="20" rx="5" />
      <rect className={styles.accent} x="66" y="20" width="20" height="20" rx="5" />
    </>
  ),
  dots: (
    <>
      {[0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => {
        const accent = row === 1 && col === 2;
        return <circle key={`${row}${col}`} className={accent ? styles.accent : styles.dotGrey} cx={34 + col * 16} cy={14 + row * 16} r={accent ? 3.6 : 2.8} />;
      }))}
    </>
  ),
  approve: (
    <>
      <circle className={styles.stroke} cx="50" cy="30" r="24" />
      <path className={styles.stroke} d="M39 30.5l8 8 15-16" />
      <circle className={styles.accent} cx="74" cy="30" r="3.6" />
    </>
  ),
  shield: (
    <>
      <path className={styles.stroke} d="M50 6l21 8v15c0 13-9 21-21 25-12-4-21-12-21-25V14z" />
      <circle className={styles.accent} cx="50" cy="29" r="4.4" />
    </>
  ),
  blocks: (
    <>
      <rect className={styles.stroke} x="30" y="32" width="19" height="19" rx="4" />
      <rect className={styles.stroke} x="51" y="32" width="19" height="19" rx="4" />
      <rect className={styles.stroke} x="30" y="11" width="19" height="19" rx="4" />
      <rect className={styles.accent} x="56" y="6" width="19" height="19" rx="4" />
    </>
  ),
  team: (
    <>
      {[20, 35, 50, 65, 80].map((x) => <circle key={x} className={styles.stroke} cx={x} cy="40" r="5.5" />)}
      <path className={styles.stroke} d="M50 20.5v14M46 19L23 35.5M48 20l-11 14.5M54 19l23 16.5M52 20l11 14.5" />
      <circle className={styles.accent} cx="50" cy="15" r="5.5" />
    </>
  ),
  window: (
    <>
      <rect className={styles.stroke} x="22" y="9" width="56" height="42" rx="6" />
      <path className={styles.stroke} d="M22 19h56M31 29h26M31 36h18" />
      <rect className={styles.accent} x="57" y="38" width="13" height="7" rx="3.5" />
    </>
  ),
};

export default function BlogVisual({ kind, className = "" }) {
  return (
    <div className={`${styles.visual} ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 100 60" className={styles.drawing}>{DRAWINGS[kind]}</svg>
    </div>
  );
}
