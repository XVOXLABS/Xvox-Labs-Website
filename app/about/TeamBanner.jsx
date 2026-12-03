"use client";

import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { about } from "@/data/about";
import { agents } from "@/data/agents";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { VOX_HREF } from "@/lib/actions";
import { agentImageSize } from "@/lib/agentImages";
import styles from "./teamBanner.module.css";
import shared from "./about.module.css";

// One puzzle piece: a 100 x 100 body with a knob on top and one on the right that overlaps its neighbour.
const PIECE =
  "M0 0H38C44 0 36-8 36-13C36-26 64-26 64-13C64-8 56 0 62 0H100V38C100 44 108 36 113 36C126 36 126 64 113 64C108 64 100 56 100 62V100H0Z";

// The five core agents in front of five interlocking pieces; the pieces slide together when the banner
// first comes into view.
export default function TeamBanner() {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const reduced = useReducedMotion();
  const { banner, hero, closing } = about;
  const members = hero.team.map((id) => agents.find((agent) => agent.id === id));

  return (
    <Section className={shared.following}>
      <div className={styles.frame}>
        <div className={styles.banner}>
          <SectionHeader layout="center" level={2} size="h2" className={styles.head} eyebrow={<Category dot={false}>{banner.label}</Category>} title={banner.title} />
          <div ref={ref} className={styles.lineup} data-state={reduced ? "static" : inView ? "in" : "out"} aria-hidden="true">
            {members.map((agent, i) => {
              const [w, h] = agentImageSize[agent.id].still;
              return (
                <span key={agent.id} className={styles.member} style={{ "--i": i, "--agent": agent.color, zIndex: members.length - i }}>
                  <svg className={styles.piece} viewBox="0 -23 123 123" focusable="false"><path d={PIECE} /></svg>
                  <span className={styles.figure}>
                    <Image src={agent.image} alt="" width={w} height={h} sizes="(min-width: 810px) 130px, 18vw" />
                  </span>
                </span>
              );
            })}
          </div>
          <p className={styles.text}>{banner.description}</p>
          <div className={styles.buttons}>
            <Button href={VOX_HREF} className={styles.primary} arrow>{closing.plan}</Button>
            <Button href={hero.book.href} variant="secondary" arrow>{hero.book.label}</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
