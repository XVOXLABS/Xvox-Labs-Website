"use client";

import { useEffect, useState } from "react";
import styles from "./motion.module.css";

const STEP = 24; // ms per character (brief: 18-28)

// Types a string that already exists in the data, with a blinking caret. The full text keeps the layout and is
// what screen readers get; the typed copy on top of it is decorative. Not playing: the full text shows.
export default function Typewriter({ text, play, delay = 0, onDone }) {
  const [count, setCount] = useState(play ? 0 : text.length);
  const [lastPlay, setLastPlay] = useState(play);
  if (play !== lastPlay) {
    setLastPlay(play);
    setCount(play ? 0 : text.length);
  }

  useEffect(() => {
    if (!play) return undefined;
    let n = 0;
    let timer = window.setTimeout(function tick() {
      n += 1;
      setCount(n);
      if (n < text.length) timer = window.setTimeout(tick, STEP);
      else onDone?.();
    }, delay);
    return () => window.clearTimeout(timer);
    // onDone is read once per play; a new function each render must not restart the typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, text, delay]);

  const typing = play && count < text.length;
  return (
    <span className={styles.tw}>
      <span className={play ? styles.twGhost : undefined}>{text}</span>
      {play ? (
        <span className={styles.twTyped} aria-hidden="true">
          {text.slice(0, count)}
          {typing ? <i className={styles.caret} /> : null}
        </span>
      ) : null}
    </span>
  );
}

// The Orchestrator's plan: typed out, then each step of it (split at commas) flashes orange in turn.
export function PlanLine({ text, play }) {
  const [typed, setTyped] = useState(false);
  const [lastPlay, setLastPlay] = useState(play);
  if (play !== lastPlay) {
    setLastPlay(play);
    if (play) setTyped(false);
  }
  if (!play || !typed) return <Typewriter text={text} play={play} onDone={() => setTyped(true)} />;
  const parts = text.split(/(,\s*)/);
  let step = 0;
  return (
    <span>
      {parts.map((p, i) =>
        /^,\s*$/.test(p) ? (
          p
        ) : (
          <span key={i} className={styles.flash} style={{ "--i": step++ }}>
            {p}
          </span>
        ),
      )}
    </span>
  );
}
