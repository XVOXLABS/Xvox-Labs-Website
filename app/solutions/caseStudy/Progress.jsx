"use client";

import { useEffect, useRef } from "react";
import styles from "./caseStudyPage.module.css";

// Thin reading-progress line at the top of the page (reference). Hidden from assistive technology.
export default function Progress() {
  const bar = useRef(null);
  useEffect(() => {
    const el = bar.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div className={styles.progress} ref={bar} aria-hidden="true" />;
}
