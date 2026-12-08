import Image from "next/image";
import Link from "next/link";
import { MonitorSmartphone, PenTool, Workflow } from "lucide-react";
import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Section from "@/components/ui/Section/Section";
import { about } from "@/data/about";
import { agents } from "@/data/agents";
import { servicePillars } from "@/data/services";
import { linkShown } from "@/lib/visibility";
import styles from "./aboutHeroOpen.module.css";

// About hero after the owner's two references (Dec 8, 2026): an open centred statement, an agent tile floating
// on each side of it, fine corner lines, and three columns underneath.
const TILES = ["scout", "relay", "sage", "quill"];
const ICONS = { operations: Workflow, products: MonitorSmartphone, experiences: PenTool };

export default function AboutHero() {
  const { hero } = about;
  return (
    <Section>
      <div className={styles.hero}>
        <div className={styles.stage}>
          <svg className={styles.lines} viewBox="0 0 1100 420" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0L120 84M1100 0L980 84M0 420L120 336M1100 420L980 336" />
          </svg>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{hero.label}</p>
            <h1><RevealWords text={hero.title} /></h1>
            <p className={styles.description}>{hero.description}</p>
            {/* The two hero buttons are removed (owner, Dec 4, 2026). "How we work" follows the visibility switch. */}
            {linkShown(hero.how.href) ? <Link href={hero.how.href}><ArrowLabel direction="right">{hero.how.label}</ArrowLabel></Link> : null}
          </div>
          <div className={styles.tiles} aria-hidden="true">
            {TILES.map((id, i) => {
              const agent = agents.find((item) => item.id === id);
              return (
                <span key={id} data-n={i} style={{ "--i": i }}>
                  <Image src={agent.image} alt="" width={72} height={72} unoptimized />
                </span>
              );
            })}
          </div>
        </div>
        <ul className={styles.pillars} role="list">
          {hero.pillars.map(({ id, area, label }) => {
            const Icon = ICONS[id];
            return (
              <li key={id}>
                <span aria-hidden="true"><Icon size={20} strokeWidth={1.6} /></span>
                <h2>{label}</h2>
                <p>{servicePillars.find((pillar) => pillar.id === area).line}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
