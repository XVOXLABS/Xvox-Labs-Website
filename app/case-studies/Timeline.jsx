"use client";

import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./caseStudy.module.css";

// Week-by-week timeline. The line fills with the accent colour as the visitor scrolls down and each week number
// turns orange when the line reaches it; it empties again on the way up. Without JavaScript only week 1 is lit.
// With reduced motion the whole line and every number show at once (CSS), with no scroll tracking.
export default function Timeline({ items }) {
  const list = useRef(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const badges = [...el.querySelectorAll("[data-badge]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      // Centre of each number, measured from the top of the list.
      const centres = badges.map((badge) => {
        const box = badge.getBoundingClientRect();
        return box.top - top + box.height / 2;
      });
      const first = centres[0];
      const last = centres[centres.length - 1];
      // The line reaches the point 60% down the screen.
      const reach = window.innerHeight * 0.6 - top;
      const fill = Math.min(Math.max(reach - first, 0), last - first);
      el.style.setProperty("--tl-start", `${first}px`);
      el.style.setProperty("--tl-length", `${last - first}px`);
      el.style.setProperty("--tl-fill", `${fill}px`);
      badges.forEach((badge, i) => {
        badge.dataset.active = i === 0 || reach >= centres[i] ? "true" : "false";
      });
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    const observer = new ResizeObserver(request);
    observer.observe(el);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <ol className={styles.timeline} ref={list}>
      {items.map((step, i) => (
        <li key={step.title} className={styles.week}>
          <span className={styles.weekNumber} data-badge data-active={i === 0 ? "true" : "false"} aria-hidden="true">{i + 1}</span>
          <div className={styles.weekBody}>
            <p className={styles.stepLabel}>{step.label}</p>
            <h3>{step.title}</h3>
            <p className={styles.weekText}>{step.text}</p>
            {step.points?.length ? (
              <ul className={styles.points}>
                {step.points.map((point) => (
                  <li key={point}>
                    <span className={styles.tick} aria-hidden="true"><Check size={14} strokeWidth={2.4} /></span>
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {step.outputs?.length ? (
            <ul className={styles.outputs} aria-label={step.title}>
              {step.outputs.map((output) => (
                <li key={output}>{output}<Check size={14} strokeWidth={2.4} aria-hidden="true" /></li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
