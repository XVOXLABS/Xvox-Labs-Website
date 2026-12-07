"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./caseStudyPage.module.css";

// "Inside the run" previews: one preview at a time, with arrows, dots and keyboard arrows (reference).
// The previews are illustrative; they are not screenshots or live data.
export default function Carousel({ slides, appHead, label }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i) => {
    const el = track.current;
    const next = Math.min(Math.max(i, 0), slides.length - 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  };

  return (
    <div className={styles.frame} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className={styles.car} ref={track} tabIndex={0} onKeyDown={onKey}>
        {slides.map((slide, i) => (
          <div key={slide.title} className={styles.slide} aria-hidden={i === index ? undefined : "true"}>
            <div className={`${styles.card} ${styles.cap}`}>
              <div>
                <span className={styles.cnum}>{i + 1} / {slides.length}</span>
                <h3>{slide.title}</h3>
                <p className={styles.muted}>{slide.text}</p>
              </div>
            </div>
            <div className={styles.mock}>
              <div className={styles.app}>
                <b>{appHead}</b>
                {slide.rows.map((row) => (
                  <div key={row} className={styles.row}>
                    <span>
                      {slide.checks ? <span className={styles.cb} aria-hidden="true"><Check size={12} strokeWidth={3} /></span> : null}
                      {row}
                    </span>
                    {slide.pill ? <span className={styles.pill}>{slide.pill}</span> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <div className={styles.dots}>
          {slides.map((slide, i) => (
            <button key={slide.title} type="button" aria-label={`Preview ${i + 1}: ${slide.title}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <div className={styles.arrows}>
          <button type="button" aria-label="Previous preview" disabled={index === 0} onClick={() => go(index - 1)}>←</button>
          <button type="button" aria-label="Next preview" disabled={index === slides.length - 1} onClick={() => go(index + 1)}>→</button>
        </div>
      </div>
    </div>
  );
}
