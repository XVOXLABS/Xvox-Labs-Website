import styles from "./aboutHero.module.css";

// Decoration drawn from the logo's stripe geometry (not the logo itself): fine lines come in, step up
// together and leave as bold orange stripes.
const WIDTH = 1100;
const COUNT = 13;
const GAP = 18; // between stripes
const FIRST = 276; // the first stripe, on the left
const RISE = 260;
const RUN = 430; // about the logo's 31 degrees
const THIN = 1.4;
const BOLD = 9;

const stripes = Array.from({ length: COUNT }, (_, i) => {
  const y = FIRST + i * GAP;
  const top = y - RISE;
  const x = 360 + i * 13; // lower stripes step a little later, as in the logo
  return [
    [0, y - THIN / 2], [x, y - THIN / 2], [x + RUN, top - BOLD / 2], [WIDTH, top - BOLD / 2],
    [WIDTH, top + BOLD / 2], [x + RUN, top + BOLD / 2], [x, y + THIN / 2], [0, y + THIN / 2],
  ].join(" ");
});

export default function HeroStripes() {
  return (
    <svg className={styles.art} viewBox={`0 0 ${WIDTH} 500`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="about-stripes" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0">
          <stop offset="0" className={styles.quiet} stopOpacity="0" />
          <stop offset="0.1" className={styles.quiet} stopOpacity="0.3" />
          <stop offset="0.34" className={styles.quiet} stopOpacity="0.3" />
          <stop offset="0.58" className={styles.bright} />
          <stop offset="0.9" className={styles.bright} />
          <stop offset="1" className={styles.bright} stopOpacity="0" />
        </linearGradient>
        <clipPath id="about-stripes-reveal">
          <rect className={styles.reveal} x="0" y="0" width={WIDTH} height="500" />
        </clipPath>
      </defs>
      <g fill="url(#about-stripes)" clipPath="url(#about-stripes-reveal)">
        {stripes.map((points) => <polygon key={points} points={points} />)}
      </g>
    </svg>
  );
}
