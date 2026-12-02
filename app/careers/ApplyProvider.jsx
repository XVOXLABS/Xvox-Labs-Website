"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import { restoreFocusIfLost } from "@/lib/focus";
import ApplyForm from "./ApplyForm";
import styles from "./careers.module.css";

const ApplyContext = createContext({ open: () => {} });
export const useApply = () => useContext(ApplyContext);

// Holds the application popup for the Careers page. Every Apply button calls open(role); the popup names the
// role (or a general application) and starts with an empty form each time it opens.
export default function ApplyProvider({ children }) {
  const [role, setRole] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((next) => {
    setRole(next ?? null);
    setFormKey((key) => key + 1);
    setIsOpen(true);
  }, []);

  // The page behind does not scroll while the popup is open, and the first field gets the focus.
  useEffect(() => {
    if (!isOpen) return undefined;
    const frame = window.requestAnimationFrame(() => document.querySelector("dialog[open] [data-autofocus]")?.focus());
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      root.style.overflow = previous;
    };
  }, [isOpen]);

  const close = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(restoreFocusIfLost, 60);
  }, []);

  const value = useMemo(() => ({ open }), [open]);
  return (
    <ApplyContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onClose={() => isOpen && close()} labelledBy="apply-title" placement="center" className={styles.dialog}>
        {formKey ? <ApplyForm key={formKey} role={role} onClose={close} /> : null}
      </Dialog>
    </ApplyContext.Provider>
  );
}
