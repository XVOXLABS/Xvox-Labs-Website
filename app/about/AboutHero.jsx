import Link from "next/link";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Button from "@/components/ui/Button/Button";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { about } from "@/data/about";
import { VOX_HREF } from "@/lib/actions";
import TeamMap from "./TeamMap";
import styles from "./aboutHero.module.css";

export default function AboutHero() {
  const { hero, closing } = about;
  return (
    <Section>
      <div className={styles.hero}>
        <SectionHeader
          level={1}
          eyebrow={<Category dot={false}>{hero.label}</Category>}
          title={hero.title}
          lead={hero.description}
          action={<div className={styles.action}>
            <div className={styles.buttons}>
              <Button href={VOX_HREF} className={styles.primary} arrow>{closing.plan}</Button>
              <Button href={hero.book.href} variant="secondary" arrow>{hero.book.label}</Button>
            </div>
            <Link href={hero.how.href} className={styles.how}><ArrowLabel direction="right">{hero.how.label}</ArrowLabel></Link>
          </div>}
        />
        <TeamMap />
      </div>
    </Section>
  );
}
