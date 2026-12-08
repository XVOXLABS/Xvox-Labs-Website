"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./relatedCaseStudies.module.css";

// A native scroll-snap row with Previous and Next buttons, shown only while the row has more than fits.
export default function CardCarousel({ label, count, children }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ scrolls: false, start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ scrolls: max > 12, start: el.scrollLeft <= 6, end: el.scrollLeft >= max - 6 });
  }, []);

  useEffect(() => {
    const el = track.current;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const go = (step) => {
    const el = track.current;
    const [first, second] = el.children;
    const distance = second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: step * distance, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div>
      <ul ref={track} className={`${styles.track} ${styles[count]}`} role="list">{children}</ul>
      {edges.scrolls ? (
        <div className={styles.controls}>
          <button type="button" aria-label={`Previous ${label}`} disabled={edges.start} onClick={() => go(-1)}><ArrowLeft size={18} aria-hidden="true" focusable="false" /></button>
          <button type="button" aria-label={`Next ${label}`} disabled={edges.end} onClick={() => go(1)}><ArrowRight size={18} aria-hidden="true" focusable="false" /></button>
        </div>
      ) : null}
    </div>
  );
}
