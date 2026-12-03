"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { about } from "@/data/about";
import { fill } from "@/lib/content";
import styles from "./teamCarousel.module.css";

// The team profiles. From 1024px this is the plain grid; below that it is a swipe carousel (native
// horizontal scrolling with snap points) with arrows and one dot for every position it can stop at.
export default function TeamCarousel({ label, gridClassName, children }) {
  const text = about.team.carousel;
  const trackRef = useRef(null);
  const [stops, setStops] = useState([0]);
  const [current, setCurrent] = useState(0);

  // Scroll positions the cards can rest at. Cards near the end share the last position.
  const measure = useCallback(() => {
    const track = trackRef.current;
    const cards = [...track.children];
    const max = track.scrollWidth - track.clientWidth;
    const next = [];
    cards.forEach((card) => {
      const stop = Math.max(0, Math.min(max, card.offsetLeft - cards[0].offsetLeft));
      if (!next.length || stop - next[next.length - 1] > 4) next.push(stop);
    });
    setStops((old) => (old.join() === next.join() ? old : next));
    const at = next.reduce((best, stop, i) => (Math.abs(stop - track.scrollLeft) < Math.abs(next[best] - track.scrollLeft) ? i : best), 0);
    setCurrent(at);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    let width = 0;
    // A filter that is opened again starts from the first card.
    const observer = new ResizeObserver(() => {
      if (!width && track.clientWidth) track.scrollLeft = 0;
      width = track.clientWidth;
      if (width) measure();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  const go = (index) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const to = Math.max(0, Math.min(stops.length - 1, index));
    trackRef.current.scrollTo({ left: stops[to], behavior: reduced ? "auto" : "smooth" });
  };

  const onKeyDown = (e) => {
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: stops.length - 1 }[e.key];
    if (next === undefined || stops.length < 2) return;
    e.preventDefault();
    go(next);
  };

  const scrollable = stops.length > 1;

  return (
    <div className={styles.carousel}>
      <div
        ref={trackRef}
        className={`${gridClassName} ${styles.track}`}
        onScroll={measure}
        onKeyDown={onKeyDown}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? "group" : undefined}
        aria-roledescription={scrollable ? text.role : undefined}
        aria-label={scrollable ? `${text.label}: ${label}` : undefined}
      >
        {children}
      </div>
      {scrollable ? (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(current - 1)} disabled={current === 0} aria-label={text.previous}>
            <Arrow direction="left" />
          </button>
          <div className={styles.dots}>
            {stops.map((stop, i) => (
              <button
                key={stop}
                type="button"
                className={styles.dot}
                onClick={() => go(i)}
                aria-label={fill(text.dot, { n: i + 1, total: stops.length })}
                aria-current={i === current ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={() => go(current + 1)} disabled={current === stops.length - 1} aria-label={text.next}>
            <Arrow />
          </button>
        </div>
      ) : null}
    </div>
  );
}
