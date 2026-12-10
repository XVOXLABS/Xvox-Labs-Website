"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import Button from "@/components/ui/Button/Button";
import { railControls } from "@/data/site";
import styles from "./MarketplaceFeatured.module.css";

// One swipeable row of cards with previous and next buttons under it. No autoplay and no looping; the
// buttons are hidden when every card already fits. Cards after `limit` never show on wider screens; on phones the
// row is a two-column grid of the first `limit` cards and "Load more" shows the rest (owner, Dec 10, 2026).
export default function Rail({ children, limit = Infinity }) {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const [open, setOpen] = useState(false);
  const count = Children.count(children);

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
    <div className={styles.rail} data-open={open ? "true" : undefined}>
      <ul ref={ref} role="list" className={styles.row} onScroll={measure}>
        {Children.map(children, (child, i) => (
          <li key={child.key} className={i < limit ? styles.cell : `${styles.cell} ${styles.extra}`}>{child}</li>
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
      {count > limit && !open ? (
        <div className={styles.more}>
          <Button variant="secondary" onClick={() => setOpen(true)}>{railControls.loadMore}</Button>
        </div>
      ) : null}
    </div>
  );
}
