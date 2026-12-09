"use client";

import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./HowSteps.module.css";

// Line illustrations for the four steps (owner's design, Dec 1, 2026): ink outlines, grey lines and orange
// highlights, drawn on one grid so they share a scale. Colours come from the site tokens.
// Each one plays a short looping sequence while it is on screen (Dec 2, 2026); the CSS holds the timing. Without
// the loop (server render, reduced motion) the illustrations show the finished picture.
const cx = (...names) => names.filter(Boolean).map((name) => styles[name]).join(" ");

const ART = {
  audit: () => (
    <g transform="translate(36 0)">
      <rect className={cx("outline", "sq1")} x="39" y="89" width="35" height="35" rx="7" />
      <rect className={cx("grey", "bar1")} x="86" y="99" width="146" height="14" rx="7" />
      <rect className={cx("outline", "sq2")} x="65" y="139" width="35" height="35" rx="7" />
      <rect className={cx("grey", "bar2")} x="111" y="149" width="108" height="14" rx="7" />
      <circle className={cx("orange", "dot3")} cx="104" cy="204" r="15" />
      <rect className={cx("orange", "bar3")} x="131" y="197" width="86" height="14" rx="7" />
    </g>
  ),
  build: () => (
    <>
      <rect className={cx("outline", "layerTop")} x="132" y="87" width="79" height="40" rx="8" />
      <rect className={cx("outline", "layerMid")} x="106" y="137" width="132" height="39" rx="8" />
      <rect className={cx("orange", "layerBase")} x="81" y="186" width="181" height="36" rx="8" />
    </>
  ),
  live: ({ on, off }) => (
    <>
      <rect className={cx("orange", "track")} x="105" y="97" width="134" height="72" rx="36" />
      <circle className={cx("white", "knob")} cx="203" cy="133" r="28" />
      <text className={cx("toggleLabel", "labelOn")} x="172" y="206" textAnchor="middle">{on}</text>
      <text className={cx("toggleLabel", "labelOff")} x="172" y="206" textAnchor="middle">{off}</text>
    </>
  ),
  support: () => (
    <>
      <rect className={styles.outline} x="100" y="66" width="142" height="176" rx="15" />
      <rect className={cx("ink", "l1")} x="121" y="90" width="81" height="8" rx="4" />
      <rect className={cx("grey", "l2")} x="121" y="110" width="100" height="8" rx="4" />
      <rect className={cx("grey", "l3")} x="121" y="129" width="70" height="8" rx="4" />
      <rect className={cx("grey", "l4")} x="121" y="149" width="90" height="8" rx="4" />
      <circle className={cx("orange", "badge")} cx="233" cy="233" r="23.5" />
      <path className={cx("tick")} d="M225 233l6 6 11-12" />
    </>
  ),
};

export default function StepArt({ kind, labels }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.3 });
  const reduced = useReducedMotion();
  // No attribute on the server and with reduced motion: the still picture.
  const play = reduced ? undefined : inView ? "run" : "pause";
  return (
    <svg ref={ref} viewBox="22 52 300 222" aria-hidden="true" data-play={play}>
      {ART[kind](labels)}
    </svg>
  );
}
