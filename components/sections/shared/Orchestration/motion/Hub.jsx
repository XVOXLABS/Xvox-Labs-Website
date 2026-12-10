"use client";

import { useEffect, useRef, useState } from "react";
import { roundedPath } from "./geometry";
import styles from "./motion.module.css";

const RING = 640; // below this width the chips sit in a ring around the centre

// Idle state before a run (owner's brief, reference C): the Orchestrator in the centre, joined to the tab's tools
// by right-angled connectors (some solid, some dashed) on a faint dotted grid. Narrow: a ring of chips.
// `play` assembles it (centre, then chips, then lines); otherwise it shows still. Decorative: the same names are
// in the flow below it.
export default function Hub({ tools, label, task, on, play }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = size ? place(tools.length, size) : null;

  return (
    <div ref={ref} className={styles.hub} data-on={on ? "" : undefined} data-play={play ? "" : undefined} aria-hidden="true">
      {layout ? (
        <>
          <svg className={styles.hubLines}>
            {layout.points.map((p, i) => (
              <path
                key={i}
                d={layout.ring ? `M${p.x} ${p.y} L${layout.cx} ${layout.cy}` : roundedPath(route(p, layout), 12)}
                className={i % 3 === 1 ? styles.hubDash : styles.hubSolid}
                pathLength="1"
                style={{ "--i": i }}
              />
            ))}
          </svg>
          <span className={styles.hubCentre} style={{ left: layout.cx, top: layout.cy }}>
            <span className={styles.hubLabel}>{label}</span>
            <b>{task}</b>
          </span>
          {tools.map((t, i) => (
            <span key={t} className={styles.hubChip} style={{ left: layout.points[i].x, top: layout.points[i].y, "--i": i }}>
              <span className={styles.mono}>{t.trim()[0]}</span>
              {t}
            </span>
          ))}
        </>
      ) : null}
    </div>
  );
}

// Chip centres: two columns either side of the centre, or a ring on narrow screens.
function place(n, { w, h }) {
  const cx = w / 2;
  const cy = h / 2;
  if (w < RING) {
    const rx = w * 0.32;
    const ry = h * 0.34;
    return { cx, cy, ring: true, points: Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), side: 0 };
    }) };
  }
  const left = Math.ceil(n / 2);
  const right = n - left;
  const ys = (k) => Array.from({ length: k }, (_, i) => h * (k === 1 ? 0.5 : 0.2 + (0.6 * i) / (k - 1)));
  return {
    cx,
    cy,
    ring: false,
    points: [...ys(left).map((y) => ({ x: w * 0.17, y, side: -1 })), ...ys(right).map((y) => ({ x: w * 0.83, y, side: 1 }))],
  };
}

// Right-angled route from a chip to the centre: across, then up or down, then into the centre.
function route(p, { cx, cy }) {
  const mid = p.x + (cx - p.x) * 0.55;
  return [[p.x, p.y], [mid, p.y], [mid, cy], [cx, cy]];
}
