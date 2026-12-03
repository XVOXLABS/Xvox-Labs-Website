"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Mail } from "lucide-react";
import Category from "@/components/ui/Category/Category";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { fill } from "@/lib/content";
import styles from "./teamShowcase.module.css";

// Brand marks drawn here: the installed icon library (lucide-react) has no brand icons.
const BRANDS = {
  x: <path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />,
  linkedin: <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />,
};

// How long each member stays before the showcase moves on by itself.
const INTERVAL = 5000;

const two = (n) => String(n).padStart(2, "0");

// One team member at a time: details on the left, the portrait stack and its dots on the right.
// Location, biography and social links appear only for members whose record has them.
export default function TeamShowcase({ team }) {
  const { members, text } = team;
  const [current, setCurrent] = useState(0);
  const dotsRef = useRef(null);
  const swipe = useRef(null);
  const count = members.length;
  const last = count - 1;

  // The showcase loops: past the last member comes the first, and back again.
  const wrap = (index) => (index + count) % count;
  const go = (index) => setCurrent(wrap(index));

  // It advances by itself while on screen. It waits while the pointer or keyboard focus is on it or the tab is
  // hidden, and never starts for visitors who ask for reduced motion.
  const reduced = useReducedMotion();
  const [viewRef, inView] = useInView({ threshold: 0.35, once: false });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const running = !reduced && inView && !hovered && !focused && !hidden && count > 1;

  useEffect(() => {
    const check = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setCurrent((index) => (index + 1) % count), INTERVAL);
    return () => clearTimeout(timer);
  }, [running, current, count]);

  const onKeyDown = (event) => {
    const to = { ArrowUp: current - 1, ArrowLeft: current - 1, ArrowDown: current + 1, ArrowRight: current + 1, Home: 0, End: last }[event.key];
    if (to === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    go(to);
    if (dotsRef.current.contains(event.target)) dotsRef.current.children[wrap(to)].focus();
  };

  // A sideways swipe over the portrait changes member; up and down still scrolls the page.
  const onPointerDown = (event) => {
    swipe.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event) => {
    if (!swipe.current) return;
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      ref={viewRef}
      className={styles.showcase}
      role="group"
      aria-roledescription={text.role}
      aria-label={text.label}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div className={styles.details}>
        <h2 className={styles.label}>
          <Category dot={false}>{team.label}</Category>
        </h2>

        <div className={styles.panels}>
          {members.map((member, i) => {
            const links = member.links ?? {};
            const hasLinks = links.x || links.linkedin || links.email;
            const bio = member.bio ?? (member.stock ? team.stockNote : null);
            return (
              <div key={member.name} className={styles.panel} data-active={i === current ? "" : undefined}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
                {hasLinks ? (
                  <ul className={styles.links} role="list">
                    {["x", "linkedin"].filter((id) => links[id]).map((id) => (
                      <li key={id}>
                        <a href={links[id]} className={styles.square} data-control="button" target="_blank" rel="noopener noreferrer" aria-label={fill(text[id], member)}>
                          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">{BRANDS[id]}</svg>
                        </a>
                      </li>
                    ))}
                    {links.email ? (
                      <li>
                        <a href={`mailto:${links.email}`} className={styles.square} data-control="button" aria-label={fill(text.email, member)}>
                          <Mail size={18} aria-hidden="true" focusable="false" />
                        </a>
                      </li>
                    ) : null}
                  </ul>
                ) : null}
                {bio ? <p className={styles.bio}>{bio}</p> : null}
              </div>
            );
          })}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.square} aria-label={text.previous} onClick={() => go(current - 1)}>
            <ChevronUp size={20} aria-hidden="true" focusable="false" />
          </button>
          <button type="button" className={styles.square} aria-label={text.next} onClick={() => go(current + 1)}>
            <ChevronDown size={20} aria-hidden="true" focusable="false" />
          </button>
          <p className={styles.counter} aria-hidden="true">{two(current + 1)} / {two(members.length)}</p>
        </div>
        {/* Not announced while it moves by itself */}
        <p className="sr-only" role="status" aria-live={reduced ? "polite" : "off"}>{fill(text.status, { ...members[current], n: current + 1, total: members.length })}</p>
      </div>

      <div className={styles.visual}>
        <div className={styles.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipe.current = null)}>
          {members.map((member, i) => {
            // The shortest way round the loop, so there are members above and below at either end
            const offset = ((i - current + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
            const place = member.location ?? (member.stock ? team.portraitLabel : null);
            return (
              <figure key={member.name} className={styles.card} data-offset={Math.max(-3, Math.min(3, offset))} aria-hidden={offset !== 0}>
                {Math.abs(offset) <= 1 ? (
                  <Image className={styles.portrait} src={member.image} alt="" width={400} height={500} sizes="(min-width: 810px) 340px, 300px" draggable={false} />
                ) : null}
                {place ? <figcaption className={styles.place}>{place}</figcaption> : null}
              </figure>
            );
          })}
        </div>
        <div className={styles.dots} ref={dotsRef}>
          {members.map((member, i) => (
            <button key={member.name} type="button" className={styles.dot} aria-label={fill(text.dot, { ...member, n: i + 1 })} aria-current={i === current ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}
