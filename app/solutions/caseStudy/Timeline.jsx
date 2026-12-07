"use client";

import { useEffect, useRef } from "react";
import styles from "./caseStudyPage.module.css";

// Process timeline: the orange line fills with the scroll and each number turns orange as the line reaches it;
// it empties again on the way up. Reduced motion and no JavaScript: handled in CSS (full line, week 1 only).
export default function Timeline({ steps }) {
  const list = useRef(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const badges = [...el.querySelectorAll("[data-badge]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      const centres = badges.map((badge) => {
        const box = badge.getBoundingClientRect();
        return box.top - top + box.height / 2;
      });
      const first = centres[0];
      const last = centres[centres.length - 1];
      const reach = window.innerHeight * 0.6 - top;
      el.style.setProperty("--tl-start", `${first}px`);
      el.style.setProperty("--tl-length", `${last - first}px`);
      el.style.setProperty("--tl-fill", `${Math.min(Math.max(reach - first, 0), last - first)}px`);
      badges.forEach((badge, i) => { badge.dataset.active = i === 0 || reach >= centres[i] ? "true" : "false"; });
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
  }, [steps]);

  return (
    <ol className={styles.timeline} ref={list}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.stepBadge} data-badge data-active={i === 0 ? "true" : "false"} aria-hidden="true">{i + 1}</span>
          <p className={styles.wk}>{step.label}</p>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
