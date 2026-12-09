"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { railControls } from "@/data/site";
import styles from "./MarketplaceFeatured.module.css";

// One swipeable row of cards with previous and next buttons under it. No autoplay and no looping; the
// buttons are hidden when every card already fits.
export default function Rail({ children }) {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const row = ref.current;
    if (!row) return;
    setEdges({ start: row.scrollLeft <= 1, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [measure]);

  const move = (step) => {
    const row = ref.current;
    const card = row.firstElementChild;
    row.scrollBy({ left: step * (card.getBoundingClientRect().width + 16) });
  };

  return (
    <div className={styles.rail}>
      <ul ref={ref} role="list" className={styles.row} onScroll={measure}>
        {Children.map(children, (child) => (
          <li key={child.key} className={styles.cell}>{child}</li>
        ))}
      </ul>
      {edges.start && edges.end ? null : (
        <div className={styles.controls}>
          <button type="button" aria-label={railControls.previous} disabled={edges.start} onClick={() => move(-1)}>
            <Arrow direction="left" />
          </button>
          <button type="button" aria-label={railControls.next} disabled={edges.end} onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
