"use client";

import { useEffect, useRef, useState } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";
import styles from "./serviceDetail.module.css";

// In-page pill bar (owner's brief, Dec 10, 2026): sticky under the header, jumps to a section and marks the one
// in view. Sections that are not on the page (no copy yet) get no pill.
export default function SectionPills({ sections, label }) {
  const reduced = useReducedMotion();
  const [present, setPresent] = useState(sections);
  const [active, setActive] = useState(sections[0].id);
  const listRef = useRef(null);
  const navRef = useRef(null);

  // While the bar is stuck under the header, its wrapper also fills the strip behind the see-through header, so
  // headings never show through above the bar.
  useEffect(() => {
    const bar = navRef.current?.closest("[data-pills-bar]");
    if (!bar) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = parseFloat(getComputedStyle(bar).top) || 0;
      bar.toggleAttribute("data-stuck", bar.getBoundingClientRect().top <= top + 1);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Keep the active pill visible when the bar scrolls sideways (phones).
  useEffect(() => {
    const list = listRef.current;
    const pill = list?.querySelector("[aria-current]");
    if (!pill) return;
    const left = list.scrollLeft + pill.getBoundingClientRect().left - list.getBoundingClientRect().left
      - (list.clientWidth - pill.offsetWidth) / 2;
    list.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  useEffect(() => {
    const found = sections.filter(({ id }) => document.getElementById(id));
    // Some sections can be left out of the page; only the rendered ones get a pill.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPresent(found);
    const targets = found.map(({ id }) => document.getElementById(id));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-30% 0px -60% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  const jump = (event, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav ref={navRef} aria-label={label} className={styles.pills}>
      <ul role="list" ref={listRef}>
        {present.map(({ id, label: text }) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(e) => jump(e, id)} aria-current={active === id ? "true" : undefined}>{text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
