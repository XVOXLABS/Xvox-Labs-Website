"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Mobile carousels (data-carousel, app/globals.css) scroll sideways. This component adds what they need:
// 1. A scrolling row that holds no link or button would be out of reach for keyboard users, so while it scrolls it
//    becomes focusable (arrow keys move it). Rows that contain links or buttons need nothing.
// 2. Previous and Next buttons with progress dots under every row that scrolls, so it is clear that there are more
//    cards. Swipe and keyboard still work. The controls are plain DOM next to the row (shown on phones only by CSS)
//    and are removed when the page changes.
const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]";
const MAX_DOTS = 8;
const ICON = {
  prev: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
};
let uid = 0;

function makeControls(row) {
  if (!row.id) row.id = `carousel-${++uid}`;
  const label = row.dataset.carouselLabel || "cards";
  const root = document.createElement("div");
  root.className = "carousel-controls";
  root.hidden = true;
  const button = (dir, text) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "carousel-button";
    b.setAttribute("aria-label", `${text} ${label}`);
    b.setAttribute("aria-controls", row.id);
    b.innerHTML = ICON[dir];
    return b;
  };
  const prev = button("prev", "Previous");
  const next = button("next", "Next");
  const progress = document.createElement("div");
  progress.className = "carousel-progress";
  progress.setAttribute("aria-hidden", "true");
  root.append(prev, progress, next);
  row.after(root);

  let dots = [];
  let count = 0;
  const cards = () => [...row.children];
  const maxScroll = () => row.scrollWidth - row.clientWidth;
  // The card nearest the start edge. At the very end the last card counts as the current one (progress dots only).
  const current = (nearest = false) => {
    const list = cards();
    if (!list.length) return 0;
    if (!nearest && row.scrollLeft >= maxScroll() - 2) return list.length - 1;
    const left = row.getBoundingClientRect().left;
    let best = 0;
    let bestDistance = Infinity;
    list.forEach((card, i) => {
      const distance = Math.abs(card.getBoundingClientRect().left - left);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    return best;
  };
  const go = (step) => {
    const list = cards();
    const target = list[Math.max(0, Math.min(list.length - 1, current(true) + step))];
    if (!target) return;
    const inset = parseFloat(getComputedStyle(row).scrollPaddingInlineStart) || 0;
    const delta = target.getBoundingClientRect().left - row.getBoundingClientRect().left - inset;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: delta, behavior: calm ? "auto" : "smooth" });
  };
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  const draw = () => {
    const list = cards();
    const scrolls = row.scrollWidth > row.clientWidth + 1 && list.length > 1;
    root.hidden = !scrolls;
    if (!scrolls) return;
    if (count !== list.length) {
      count = list.length;
      progress.textContent = "";
      dots = [];
      if (count <= MAX_DOTS) {
        for (let i = 0; i < count; i++) {
          const dot = document.createElement("span");
          dot.className = "carousel-dot";
          progress.append(dot);
          dots.push(dot);
        }
      }
    }
    const at = current();
    if (dots.length) dots.forEach((dot, i) => dot.toggleAttribute("data-active", i === at));
    else progress.textContent = `${at + 1} / ${count}`;
    prev.disabled = row.scrollLeft <= 1;
    next.disabled = row.scrollLeft >= maxScroll() - 2;
  };
  row.addEventListener("scroll", draw, { passive: true });
  return { root, draw, cleanup: () => { row.removeEventListener("scroll", draw); root.remove(); } };
}

export default function CarouselFocus() {
  const pathname = usePathname();

  useEffect(() => {
    const rows = [...document.querySelectorAll("[data-carousel]")];
    const controls = new Map();
    const update = (row) => {
      const scrolls = row.scrollWidth > row.clientWidth + 1;
      const needs = scrolls && !row.querySelector(FOCUSABLE);
      if (needs) {
        row.setAttribute("tabindex", "0");
        row.setAttribute("role", "group");
        if (row.dataset.carouselLabel) row.setAttribute("aria-label", row.dataset.carouselLabel);
      } else if (row.dataset.carouselFocus) {
        row.removeAttribute("tabindex");
        row.removeAttribute("role");
        row.removeAttribute("aria-label");
      }
      if (needs) row.dataset.carouselFocus = "true";
      else delete row.dataset.carouselFocus;
      if (!controls.has(row)) controls.set(row, makeControls(row));
      controls.get(row).draw();
    };
    const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => update(target)));
    const changes = new MutationObserver((records) => records.forEach(({ target }) => update(target)));
    rows.forEach((row) => {
      observer.observe(row);
      changes.observe(row, { childList: true });
    });
    return () => {
      observer.disconnect();
      changes.disconnect();
      controls.forEach(({ cleanup }) => cleanup());
    };
  }, [pathname]);

  return null;
}
