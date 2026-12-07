"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { agents } from "@/data/agents";
import { items, itemTypes } from "@/data/marketplace";
import { pricingDisplay } from "@/data/pricing";
import { solutions } from "@/data/solutions";
import { flow } from "@/data/vox";
import styles from "./VoxChat.module.css";
import { enquiry } from "@/data/enquiry";
import { PURCHASE_ENABLED } from "@/lib/commerce";
import ArrowLabel from "@/components/ui/Arrow/Arrow";

const bySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
const agentById = Object.fromEntries(agents.map((a) => [a.id, a]));
const money = (n) => `$${n.toLocaleString("en-US")}`;

// When the control that had focus was removed (a quick reply), move focus to the
// first control of the newly added part so keyboard users are not dropped to the page.
function useFocusIfLost(ref) {
  useEffect(() => {
    const el = ref.current;
    const active = document.activeElement;
    if (!el || (active && active !== document.body && el.closest("dialog")?.contains(active))) return;
    el.querySelector("a, button:not(:disabled), input, select")?.focus();
  }, [ref]);
}

// Quick replies. multi = 0: one tap answers. multi = n: toggle up to n, then Continue.
// Like the prototype, going over the limit drops the first selected option in list order.
export function QuickReplies({ options, multi, onPick }) {
  const ref = useRef(null);
  const [selected, setSelected] = useState([]);
  useFocusIfLost(ref);

  const toggle = (i) =>
    setSelected((s) => {
      const next = s.includes(i) ? s.filter((x) => x !== i) : [...s, i].sort((a, b) => a - b);
      return next.length > multi ? next.slice(1) : next;
    });

  return (
    <div ref={ref} className={styles.part}>
      <div className={styles.options}>
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            className={styles.option}
            aria-pressed={multi ? selected.includes(i) : undefined}
            onClick={() => (multi ? toggle(i) : onPick(o))}
          >
            {o}
          </button>
        ))}
      </div>
      {multi ? (
        <button
          type="button"
          className={`${styles.btn} ${styles.accent}`}
          onClick={() => selected.length && onPick(selected.map((i) => options[i]).join(", "))}
        >
          {flow.continue}
        </button>
      ) : null}
    </div>
  );
}

// An answer from the site's own records: the text, links to the pages it came from, a Contact action when the
// site does not hold the answer, and a way back to the guided plan.
export function Answer({ answer, onBook, onNavigate, onPlan }) {
  return (
    <div className={styles.part}>
      <p className={styles.message}>{answer.text}</p>
      {answer.links.length || answer.contact || onPlan ? (
        <div className={styles.actions}>
          {answer.links.map((l) => (
            <Link key={l.href} href={l.href} className={`${styles.btn} ${styles.ghost}`} onClick={onNavigate}>
              {l.label}
            </Link>
          ))}
          {answer.contact ? (
            <button type="button" className={`${styles.btn} ${styles.accent}`} onClick={onBook}>
              Contact the team
            </button>
          ) : null}
          {onPlan ? (
            <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={onPlan}>
              Build my plan
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

// "Here is what I am seeing": the local first-look plan (prototype localReport + renderReport).
// Marketplace prices follow the approved rule: only published prices are shown.
export function Report({ report, onBook, onNavigate }) {
  const ref = useRef(null);
  const r = flow.report;
  useFocusIfLost(ref);
  const ids = [];
  report.solutions.forEach((s) =>
    items.forEach((i) => {
      if (i.solutions.includes(s.slug) && !ids.includes(i.id)) ids.push(i.id);
    }),
  );
  const listed = ids.slice(0, r.maxItems).map((id) => items.find((i) => i.id === id));
  const agentIds = [];
  report.solutions.forEach((s) => bySlug[s.slug].agentIds.forEach((a) => !agentIds.includes(a) && agentIds.push(a)));
  const anyUnpublished = listed.some((i) => i.priceStatus !== "published");

  return (
    <div ref={ref} className={`${styles.part} ${styles.card}`}>
      <h2 className={styles.cardTitle}>{r.title}</h2>
      <div className={styles.rep}>
        <section>
          <h3>{r.situation}</h3>
          <p>{report.summary}</p>
        </section>
        {report.problems.length ? (
          <section>
            <h3>{r.problems}</h3>
            <ul>
              {report.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <section>
          <h3>{r.help}</h3>
          <ul>
            {report.solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} onClick={onNavigate}>
                  {bySlug[s.slug].pain}
                </Link>
                <br />
                <span className={styles.muted}>{s.why}</span>
              </li>
            ))}
          </ul>
        </section>
        {listed.length ? (
          <section>
            <h3>{r.marketplace}</h3>
            <ul>
              {listed.map((i) => (
                <li key={i.id}>
                  <Link href={`/marketplace/${i.id}`} onClick={onNavigate}>
                    {i.name}
                  </Link>{" "}
                  <span className={styles.small}>
                    {itemTypes[i.type].name}
                    {PURCHASE_ENABLED ? ` · ${i.priceStatus === "published" ? `${money(i.price)}${i.unit === "/month" ? r.perMonth : ""}` : pricingDisplay.placeholderLabel}` : null}
                  </span>
                </li>
              ))}
            </ul>
            {!PURCHASE_ENABLED || anyUnpublished ? (
              <Link href={pricingDisplay.placeholderCta.href} className={`${styles.btn} ${styles.ghost} ${styles.spaced}`} onClick={onNavigate}>
                {PURCHASE_ENABLED ? pricingDisplay.placeholderCta.label : enquiry.label}
              </Link>
            ) : null}
          </section>
        ) : null}
        <section>
          <h3>{r.agents}</h3>
          <p>
            {agentIds.map((a, k) => (
              <span key={a}>
                {k ? ", " : ""}
                <Link href={`/how-it-works/agents/${a}`} onClick={onNavigate}>
                  {agentById[a].name}
                </Link>
              </span>
            ))}
          </p>
        </section>
        {report.automationNote ? (
          <section>
            <h3>{r.automation}</h3>
            <p>{report.automationNote}</p>
          </section>
        ) : null}
        <section>
          <h3>{r.next}</h3>
          <p>{r.nextText}</p>
        </section>
      </div>
      <div className={styles.actions}>
        <button type="button" className={`${styles.btn} ${styles.accent}`} onClick={onBook}>
          <ArrowLabel>{r.book}</ArrowLabel>
        </button>
      </div>
    </div>
  );
}
