import { Check, Minus } from "lucide-react";
import Link from "next/link";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Section from "@/components/ui/Section/Section";
import { comparisonIntros, comparisonText as T } from "@/data/solutionComparison";
import styles from "./solutionComparison.module.css";

function Side({ label, title, points, icon: Icon, after = false }) {
  return (
    <article className={`${styles.side} ${after ? styles.after : styles.before}`}>
      <header className={styles.sideHead}>
        <p className={styles.label}>{label}</p>
        <h3>{title}</h3>
      </header>
      <ul className={styles.points} role="list">
        {points.map((point) => (
          <li key={point}>
            <span className={styles.mark} aria-hidden="true"><Icon size={14} strokeWidth={3} focusable="false" /></span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

// "Today" against "With this solution", then the data line with its Trust link. Point n on the
// left and point n on the right share a row from 810px.
export default function SolutionComparison({ solution, headings, dataLine, trust }) {
  const intro = comparisonIntros[solution.slug];
  const [today, withIt] = headings;
  return (
    <Section className={styles.section}>
      <SectionHead eyebrow={T.eyebrow} title={intro.title} lead={intro.lead} />
      <div>
        <div className={styles.compare}>
          <Side label={T.before} title={today} points={solution.without} icon={Minus} />
          <Side label={T.after} title={withIt} points={solution.with} icon={Check} after />
        </div>
        <div className={styles.data}>
          <div>
            <h3>{T.dataTitle}</h3>
            <p>{dataLine}</p>
          </div>
          <Link href={trust.href}><ArrowLabel>{trust.text}</ArrowLabel></Link>
        </div>
      </div>
    </Section>
  );
}
