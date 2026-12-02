"use client";

import Button from "@/components/ui/Button/Button";
import { useApply } from "./ApplyProvider";

// Opens the application popup, for a role or (without one) as a general application.
export function ApplyButton({ role, children, variant, className }) {
  const { open } = useApply();
  return <Button variant={variant} className={className} onClick={() => open(role)}>{children}</Button>;
}

// A button that scrolls smoothly to a section on this page (and moves focus there).
export function ScrollButton({ to, children, variant }) {
  const go = (event) => {
    const target = document.getElementById(to);
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${to}`);
    target.focus({ preventScroll: true });
  };
  return <Button href={`#${to}`} variant={variant} onClick={go}>{children}</Button>;
}
