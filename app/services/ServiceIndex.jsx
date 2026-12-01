"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./services.module.css";

function sectionFor(hash) {
  const section = document.getElementById(hash.slice(1));
  return section?.hasAttribute("data-service-section") ? section : null;
}

export default function ServiceIndex({ label, entries }) {
  const indexRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = entries.map(({ href }) => sectionFor(new URL(href, window.location.href).hash));
    const first = sections[0];
    if (!first) return;

    let frame = 0;
    function updateActive() {
      frame = 0;
      const header = document.querySelector("body > header");
      const start = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      let current = first;
      for (const section of sections) {
        if (!section || section.getBoundingClientRect().top > start) break;
        current = section;
      }
      setActive(current.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    // Keep browser and Next.js navigation for other pages and modified clicks.
    // Same-page jumps also support a repeat click on the current fragment.
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      const location = window.location;
      if (!link?.hash || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;

      const section = sectionFor(link.hash);
      if (!section) return;
      event.preventDefault();
      if (link.hash !== location.hash) window.history.pushState(null, "", link.hash);
      section.focus({ preventScroll: true });
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ block: "start", behavior: reducedMotion ? "instant" : "smooth" });
      scheduleUpdate();
    }

    function focusFragment() {
      sectionFor(window.location.hash)?.focus({ preventScroll: true });
      scheduleUpdate();
    }

    focusFragment();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(first.parentElement);
    document.addEventListener("click", onClick, true);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("popstate", focusFragment);
    window.addEventListener("hashchange", focusFragment);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("popstate", focusFragment);
      window.removeEventListener("hashchange", focusFragment);
    };
  }, [entries]);

  useEffect(() => {
    const nav = indexRef.current;
    const link = nav.querySelector('[aria-current="location"]');
    if (!link || nav.scrollWidth <= nav.clientWidth) return;
    const offset = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    nav.scrollLeft = offset;
  }, [active]);

  return (
    <nav ref={indexRef} className={styles.serviceIndex} aria-label={label} data-service-index>
      <ol role="list">
        {entries.map(({ id, href, title, number }) => (
          <li key={id}>
            <a href={href} aria-current={(active ?? entries[0].id) === id ? "location" : undefined}>
              <span className={styles.serviceNumber} aria-hidden="true">{number}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
