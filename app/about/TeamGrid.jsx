"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { fill } from "@/lib/content";
import styles from "./teamGrid.module.css";

// People per page: always two rows, of five, three or two columns.
const perPageNow = () => (window.matchMedia("(min-width: 1200px)").matches ? 10 : window.matchMedia("(min-width: 810px)").matches ? 6 : 4);

// The team as a grid of round portraits (owner's reference, Dec 8, 2026). When there are more people than two
// rows hold, the rows become pages: arrows or a swipe move between them, never by themselves.
export default function TeamGrid({ team }) {
  const { members, text } = team;
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const track = useRef(null);

  useEffect(() => {
    const update = () => setPerPage(perPageNow());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // A new page size starts again at the first person
  useEffect(() => {
    track.current.scrollLeft = 0;
  }, [perPage]);

  const pages = [];
  for (let i = 0; i < members.length; i += perPage) pages.push(members.slice(i, i + perPage));
  const many = pages.length > 1;
  const current = Math.min(page, pages.length - 1);

  const go = (to) => {
    const target = track.current.children[to];
    if (target) track.current.scrollTo({ left: target.offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const { scrollLeft, clientWidth } = track.current;
    setPage(Math.round(scrollLeft / clientWidth));
  };

  const onKeyDown = (event) => {
    const to = { ArrowLeft: current - 1, ArrowRight: current + 1 }[event.key];
    if (!many || to === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    go(to);
  };

  return (
    <div className={styles.team}>
      <SectionHeader size="h2" title={team.label} lead={team.stockNote} />
      <div
        ref={track}
        className={styles.track}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={many ? 0 : undefined}
        role="group"
        aria-roledescription={many ? text.role : undefined}
        aria-label={text.label}
      >
        {pages.map((people, i) => (
          <ul key={i} className={styles.page} role="list">
            {people.map((member) => (
              <li key={member.name} className={styles.person}>
                <span className={styles.photo}>
                  <Image src={member.image} alt="" fill sizes="(max-width: 809px) 40vw, 160px" draggable={false} style={{ objectPosition: member.focus }} />
                </span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>
      {many ? (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} aria-label={text.previousGroup} disabled={current === 0} onClick={() => go(current - 1)}>
            <ChevronLeft size={20} aria-hidden="true" focusable="false" />
          </button>
          <button type="button" className={styles.arrow} aria-label={text.nextGroup} disabled={current === pages.length - 1} onClick={() => go(current + 1)}>
            <ChevronRight size={20} aria-hidden="true" focusable="false" />
          </button>
          <p className="sr-only" role="status">{fill(text.page, { n: current + 1, total: pages.length })}</p>
        </div>
      ) : null}
    </div>
  );
}
