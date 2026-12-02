"use client";

import { useEffect } from "react";

function sectionFor(hash) {
  const section = document.getElementById(hash.slice(1));
  return section?.hasAttribute("data-service-section") ? section : null;
}

export default function ServiceFragments() {
  useEffect(() => {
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
    }

    function focusFragment() {
      sectionFor(window.location.hash)?.focus({ preventScroll: true });
    }

    focusFragment();
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", focusFragment);
    window.addEventListener("hashchange", focusFragment);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", focusFragment);
      window.removeEventListener("hashchange", focusFragment);
    };
  }, []);

  return null;
}
