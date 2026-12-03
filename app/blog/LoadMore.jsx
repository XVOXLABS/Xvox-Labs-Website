"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import styles from "./blog.module.css";

// "Load more": a real link to the longer listing (it works without JavaScript and can be crawled). With
// JavaScript the next batch is fetched and added below the cards already shown, without moving the page.
// Its wording comes in as props, so the article records stay on the server.
export default function LoadMore({ href, count, gridId, label, loadingLabel, status }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const focusFrom = useRef(null);

  // When the last batch removes the button, a keyboard user is moved to the first of the new cards.
  useEffect(() => {
    if (focusFrom.current === null || href) return;
    document.getElementById(gridId)?.children[focusFrom.current]?.querySelector("a")?.focus({ preventScroll: true });
    focusFrom.current = null;
  }, [count, href, gridId]);

  const load = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (pending) return;
    focusFrom.current = event.detail === 0 ? count : null;
    startTransition(() => router.replace(href, { scroll: false }));
  };

  return (
    <div className={styles.more}>
      {href ? (
        <Button href={href} variant="secondary" prefetch={false} onClick={load} aria-disabled={pending || undefined}>
          {pending ? (
            <span className={styles.loading}><span className={styles.spinner} aria-hidden="true" />{loadingLabel}…</span>
          ) : label}
        </Button>
      ) : null}
      <p className="sr-only" role="status">{pending ? loadingLabel : status}</p>
    </div>
  );
}
