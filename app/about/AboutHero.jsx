import Link from "next/link";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { about } from "@/data/about";
import { linkShown } from "@/lib/visibility";
import TeamMap from "./TeamMap";
import styles from "./aboutHero.module.css";

export default function AboutHero() {
  const { hero } = about;
  return (
    <Section>
      <div className={styles.hero}>
        <SectionHeader
          level={1}
          eyebrow={<Category dot={false}>{hero.label}</Category>}
          title={hero.title}
          lead={hero.description}
          // The two hero buttons are removed (owner, Dec 4, 2026). "How we work" follows the visibility switch.
          action={linkShown(hero.how.href) ? <Link href={hero.how.href} className={styles.how}><ArrowLabel direction="right">{hero.how.label}</ArrowLabel></Link> : undefined}
        />
        <TeamMap />
      </div>
    </Section>
  );
}
