"use client";

import { useEffect, useRef } from "react";

// The heading block of a two-column section header. CSS leaves a wrapped heading's box at its full width, so
// the box is narrowed to its longest line: the block then ends exactly at the container's right edge.
// Without JavaScript, or in one column, the CSS width applies.
export default function HugBlock({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const block = ref.current;
    const header = block.parentElement;
    let width = -1;
    const fit = () => {
      block.style.width = "";
      if (getComputedStyle(header).gridTemplateColumns.split(" ").length < 2) return;
      const left = block.getBoundingClientRect().left;
      let right = 0;
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) right = Math.max(right, rect.right);
      }
      // Buttons keep their own padding to the right of their text.
      for (const control of block.querySelectorAll("a[class], button")) right = Math.max(right, control.getBoundingClientRect().right);
      if (right > left) block.style.width = `${Math.ceil(right - left) + 1}px`;
    };
    // Only a change of the header's width can change the line breaks.
    const observer = new ResizeObserver(([entry]) => {
      if (Math.round(entry.contentRect.width) === width) return;
      width = Math.round(entry.contentRect.width);
      fit();
    });
    observer.observe(header);
    document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [children]);

  return <div ref={ref} className={className}>{children}</div>;
}
