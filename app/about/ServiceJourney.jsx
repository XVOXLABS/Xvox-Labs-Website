"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { about } from "@/data/about";
import { agents } from "@/data/agents";
import { agentImageSize } from "@/lib/agentImages";
import styles from "./serviceJourney.module.css";
import shared from "./about.module.css";

const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// The five services as one winding path. Each step follows the scroll position: its stretch of the dotted
// line is drawn, its mascot walks in and its card rises (scrolling back reverses it). Without JavaScript
// or with reduced motion every step is shown finished.
export default function ServiceJourney() {
  const listRef = useRef(null);
  const { label, title, linkLabel, cards, all } = about.services;

  useEffect(() => {
    const list = listRef.current;
    const steps = [...list.children];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = () => {
      frame = 0;
      if (reduced.matches) {
        delete list.dataset.motion;
        return;
      }
      const vh = window.innerHeight;
      // Read every position first, then write, to keep one layout pass per frame.
      const tops = steps.map((step) => step.getBoundingClientRect().top);
      steps.forEach((step, i) => {
        // 0 when the step enters near the bottom of the screen, 1 once it is about a third higher.
        const p = clamp((vh * 0.96 - tops[i]) / (vh * 0.36));
        step.style.setProperty("--p", ease(p).toFixed(3));
        // The straight stretch is drawn first, then the bend that leads to the next step.
        step.style.setProperty("--along", clamp(p * 1.7).toFixed(3));
        step.style.setProperty("--turn", clamp((p - 0.55) / 0.4).toFixed(3));
      });
      list.dataset.motion = "on";
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener("change", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <Section className={shared.following}>
      <SectionHeader layout="center" level={2} size="h2" eyebrow={<Category dot={false}>{label}</Category>} title={title} />
      <ol ref={listRef} className={styles.path} role="list">
        {cards.map((card) => {
          const agent = agents.find(({ id }) => id === card.agent);
          const [w, h] = agentImageSize[agent.id].still;
          return (
            <li key={card.title} className={styles.step}>
              <span className={styles.track} aria-hidden="true"><i /></span>
              <span className={styles.bend} aria-hidden="true"><i /></span>
              <span className={styles.mascot} aria-hidden="true">
                <Image src={agent.image} alt="" width={w} height={h} sizes="(min-width: 810px) 110px, 64px" />
              </span>
              <article className={styles.card}>
                <div className={styles.inner}>
                  <span className={styles.agent}><Category color={agent.color}>{agent.name}</Category></span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <Link href={card.href} className={styles.link} aria-label={`${linkLabel} about ${card.title}`}>
                    <span>{linkLabel}</span><Arrow />
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
      <Link href={all.href} className={styles.all}>
        <span>
          <strong>{all.title}</strong>
          <span>{all.description}</span>
        </span>
        <span className={styles.allArrow}><Arrow /></span>
      </Link>
    </Section>
  );
}
