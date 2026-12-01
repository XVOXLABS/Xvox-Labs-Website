"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ContactForm from "@/components/sections/home/Contact/ContactForm";
import ContactPanels from "@/components/sections/shared/ContactPanels/ContactPanels";
import Dialog from "@/components/ui/Dialog/Dialog";
import { contactPopup as text } from "@/data/contact";
import { enquiry } from "@/data/enquiry";
import { OPEN_CONTACT_EVENT, openVox } from "@/lib/actions";
import { restoreFocusIfLost } from "@/lib/focus";
import { PREFERENCE_EVENT } from "@/lib/preference";
import styles from "./ContactModal.module.css";

// The site-wide contact popup (owner's designs, Dec 1, 2026). Every link to the contact page opens it
// instead of leaving the page (as does openContact(), used by Ask Vox), except the links in the navbar (marked data-site-header), which go to the
// contact page, and the review index, which lists page links. The links keep their address, so opening in a
// new tab and browsing without JavaScript still work.
export default function ContactModal({ title, fields }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The form is created on first use and then kept, so a closed popup does not lose what was typed. After
  // a confirmed submission the next opening starts with an empty form.
  const [formKey, setFormKey] = useState(0);
  const [sent, setSent] = useState(false);
  // Whether the button that opened the popup saved a topic. An earlier button's topic is not shown.
  const [hasTopic, setHasTopic] = useState(false);
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    let timer = 0;
    let saved = false;
    const onSaved = () => {
      saved = true;
    };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.closest("[data-site-header]")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== enquiry.href) return;
      if (window.location.pathname === "/review") return;
      // Stops the navigation only: the link's own handlers still run (topic saving, closing menus).
      e.preventDefault();
      saved = false;
      window.addEventListener(PREFERENCE_EVENT, onSaved);
      timer = window.setTimeout(() => {
        window.removeEventListener(PREFERENCE_EVENT, onSaved);
        setHasTopic(saved);
        setFormKey((key) => key || 1);
        setOpen(true);
      }, 0);
    };
    // Capture phase, so this runs before Next's <Link> starts the navigation.
    document.addEventListener("click", onClick, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(PREFERENCE_EVENT, onSaved);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    const onRequest = () => {
      setHasTopic(false);
      setFormKey((key) => key || 1);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONTACT_EVENT, onRequest);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, onRequest);
  }, []);

  // The page behind does not scroll while the popup is open (the lock goes on <html>, see HeaderClient).
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const close = () => {
    if (!open) return;
    setOpen(false);
    if (sent) {
      setSent(false);
      setFormKey((key) => key + 1);
    }
    // If the opening link is gone (a closed menu), focus moves to the page content.
    window.setTimeout(restoreFocusIfLost, 60);
  };

  const askVox = () => {
    close();
    window.setTimeout(openVox, 0);
  };

  return (
    <Dialog open={open} onClose={close} labelledBy="contact-modal-title" placement="center" className={styles.dialog}>
      <ContactPanels title={title} titleId="contact-modal-title" onAskVox={askVox} className={styles.frame} scrollClassName={styles.columns}
        close={(
          <button type="button" className={styles.close} aria-label={text.close} onClick={close}>
            <X size={16} strokeWidth={2} aria-hidden="true" focusable="false" />
          </button>
        )}>
        {formKey ? <ContactForm key={formKey} {...fields} popup idPrefix="modal-contact" useTopic={hasTopic}
          fallbackSubject={title} onSent={() => setSent(true)} /> : null}
      </ContactPanels>
    </Dialog>
  );
}
