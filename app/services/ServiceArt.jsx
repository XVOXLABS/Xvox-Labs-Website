"use client";

import { useLayoutEffect, useRef, useState } from "react";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { serviceScenes } from "./ServiceScenes";
import styles from "./serviceArt.module.css";

const FULL = "0 0 360 248";
const PAD = 22;

// Three distinct parts of a drawing, left to right: the largest groups (at any depth) that are neither tiny nor
// most of the drawing and do not overlap much; three zoomed regions when the drawing has fewer such parts.
function pickParts(svg) {
  const frame = svg.getBoundingClientRect();
  const scale = 360 / frame.width;
  const area = 360 * 248;
  const boxes = [...svg.querySelectorAll("g")].filter((g) => !g.closest("svg svg")).map((g) => {
    const r = g.getBoundingClientRect();
    return { g, x: (r.left - frame.left) * scale, y: (r.top - frame.top) * scale, w: r.width * scale, h: r.height * scale };
  }).filter(({ w, h }) => w * h > area * 0.03 && w * h < area * 0.5)
    .sort((a, b) => b.w * b.h - a.w * a.h);
  const overlap = (a, b) => {
    const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return w > 0 && h > 0 ? (w * h) / Math.min(a.w * a.h, b.w * b.h) : 0;
  };
  const picked = [];
  for (const box of boxes) {
    if (picked.length < 3 && picked.every((p) => overlap(p, box) < 0.35)) picked.push(box);
  }
  if (picked.length < 3) {
    return [0, 1, 2].map((i) => ({ x: 20 + i * 106, y: 50, w: 108, h: 148 }));
  }
  return picked.sort((a, b) => a.x - b.x || a.y - b.y);
}

// `detail` (service pages, SERVICE-PAGES-1): zoom onto one card of the drawing (the n-th of its largest cards,
// left to right), so a row can show one part of the service's own artwork.
export default function ServiceArt({ serviceId, className = "", detail }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.2 });
  const reducedMotion = useReducedMotion();
  const svgRef = useRef(null);
  const [viewBox, setViewBox] = useState(FULL);
  const Scene = serviceScenes[serviceId];

  useLayoutEffect(() => {
    if (detail == null || !svgRef.current) return;
    const svg = svgRef.current;
    const c = pickParts(svg)[detail % 3];
    if (!c) return;
    // Fade everything but the chosen part, so the row shows one element of the drawing.
    svg.querySelectorAll("[data-dim]").forEach((el) => el.removeAttribute("data-dim"));
    for (let node = c.g; node && node !== svg; node = node.parentNode) {
      for (const sibling of node.parentNode.children) if (sibling !== node) sibling.setAttribute("data-dim", "");
    }
    // Keep the drawing's proportions so every crop fills the panel the same way.
    const ratio = 360 / 248;
    let w = c.w + PAD * 2;
    let h = c.h + PAD * 2;
    if (w / h > ratio) h = w / ratio; else w = h * ratio;
    setViewBox(`${c.x + c.w / 2 - w / 2} ${c.y + c.h / 2 - h / 2} ${w} ${h}`);
  }, [detail, serviceId]);

  return (
    <div ref={ref} className={`${styles.frame} ${className}`.trim()} data-service-art={serviceId}
      data-motion={reducedMotion ? undefined : inView ? "run" : "pause"} aria-hidden="true">
      <svg ref={svgRef} className={styles.canvas} viewBox={viewBox} focusable="false">
        <Scene />
      </svg>
    </div>
  );
}
