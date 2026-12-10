"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { VOX_HREF, isExternal, openCart, openVox, externalProps } from "@/lib/actions";
import styles from "./MobileMenu.module.css";
import { PURCHASE_ENABLED } from "@/lib/commerce";
import Button from "@/components/ui/Button/Button";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import SocialLinks from "@/components/layout/Footer/SocialLinks";

const BOOK_HREF = "/book";
// Groups whose links fold under their heading; the links of every other group are listed as rows.
const FOLDING = 2;

// Menu at 1120px and below (owner's reference, Dec 10, 2026, in the site's light style): Solutions and Services
// open in place, the other pages are rows with a chevron, and "Get your AI plan" and "Book a call" are buttons
// at the foot with the social links. All menu links are kept (data/navigation.js -> lib/navigation).
export default function MobileMenu({ id, open, groups, cartLabel, cartCount, onNavigate }) {
  const panelRef = useRef(null);
  const [expanded, setExpanded] = useState(null);

  // Move focus into the menu when it opens. preventScroll keeps the page where it is: the phone
  // scroll-padding would otherwise move it. The panel starts at its top so the focused item is visible.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    panel.querySelector(`.${styles.list}`).scrollTop = 0;
    panel.querySelector("button, a")?.focus({ preventScroll: true });
  }, [open]);

  // Every time the menu opens, the folding groups start closed.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setExpanded(null);
  }

  const folding = groups.slice(0, FOLDING);
  const rest = groups.slice(FOLDING).flatMap((g) => g.links);
  const plan = rest.find((l) => l.href === VOX_HREF);
  const book = rest.find((l) => l.href === BOOK_HREF);
  const rows = rest.filter((l) => l !== plan && l !== book);

  const go = (link, className, children) =>
    link.href === VOX_HREF ? (
      <button
        type="button"
        className={className}
        onClick={() => {
          onNavigate();
          openVox();
        }}
      >
        {children}
      </button>
    ) : (
      <Link href={link.href} className={className} onClick={onNavigate} {...externalProps(link.href)}>
        {children}
      </Link>
    );

  return (
    <div id={id} ref={panelRef} className={styles.panel} hidden={!open}>
      <nav aria-label="Menu" className={styles.list}>
        <ul role="list">
          {folding.map((group, i) => {
            const isOpen = expanded === i;
            const subId = `${id}-group-${i}`;
            return (
              <li key={group.heading}>
                <button type="button" className={styles.row} aria-expanded={isOpen} aria-controls={subId} onClick={() => setExpanded(isOpen ? null : i)}>
                  <span>{group.heading}</span>
                  <ChevronDown className={styles.chevron} size={20} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <ul role="list" id={subId} className={styles.sub} hidden={!isOpen}>
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      {go(link, styles.subRow, (
                        <>
                          <span>{link.label.replace(/\s*[↗→]$/, "")}</span>
                          {isExternal(link.href) ? <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /> : <Arrow />}
                        </>
                      ))}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
          {rows.map((link) => (
            <li key={link.href + link.label}>
              {go(link, styles.row, (
                <>
                  <span>{link.label}</span>
                  <ChevronRight className={styles.chevron} size={20} strokeWidth={1.75} aria-hidden="true" />
                </>
              ))}
            </li>
          ))}
          {PURCHASE_ENABLED ? (
            <li>
              <button
                type="button"
                className={styles.row}
                onClick={() => {
                  onNavigate();
                  openCart();
                }}
              >
                {cartLabel} ({cartCount})
              </button>
            </li>
          ) : null}
        </ul>
      </nav>
      <div className={styles.foot}>
        <div className={styles.actions}>
          {plan ? (
            <Button href={plan.href} variant="secondary" full onClick={onNavigate}>
              {plan.label}
            </Button>
          ) : null}
          {book ? (
            <Button href={book.href} full onClick={onNavigate}>
              {book.label}
            </Button>
          ) : null}
        </div>
        <SocialLinks />
      </div>
    </div>
  );
}
