"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./motion.module.css";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

// A heading that reveals word by word from blur to sharp, 60ms apart, the first time it scrolls into view
// (owner's brief, Dec 10, 2026). Server HTML and no-JavaScript visitors get the plain words; reduced motion
// shows them at once.
export default function BlurWords({ text }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("plain");

  useIso(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const el = ref.current;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;
    setPhase("armed");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setPhase("in");
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={styles.blurWords} data-phase={phase}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          {i ? " " : null}
          <span style={{ "--i": i }}>{w}</span>
        </Fragment>
      ))}
    </span>
  );
}
