import { Bot, Check, Minus, ScrollText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Section from "@/components/ui/Section/Section";
import { comparisonIntros, comparisonText as T, toolLogos } from "@/data/solutionComparison";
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

// The tool's own logo, or a line icon for the two entries that are not brands. Decorative: the name follows.
function ToolMark({ name }) {
  if (toolLogos[name]) {
    // Zoho's mark is a wide wordmark and gets a wider box.
    const wide = toolLogos[name] === "zoho" ? styles.wide : "";
    return <Image className={`${styles.logo} ${wide}`} src={`/brand/tools/${toolLogos[name]}.svg`} alt="" width={26} height={26} unoptimized />;
  }
  const Icon = name === "Audit logs" ? ScrollText : Bot;
  return <Icon className={styles.logo} size={26} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
}

// "Today" against "With this solution", then the tools and the data line with its Trust link. Point n on the
// left and point n on the right share a row from 810px.
export default function SolutionComparison({ solution, headings, tools, dataLine, trust }) {
  const intro = comparisonIntros[solution.slug];
  const [today, withIt, , worksWith] = headings;
  return (
    <Section className={styles.section}>
      <SectionHead eyebrow={T.eyebrow} title={intro.title} lead={intro.lead} />
      <div>
        <div className={styles.compare}>
          <Side label={T.before} title={today} points={solution.without} icon={Minus} />
          <Side label={T.after} title={withIt} points={solution.with} icon={Check} after />
        </div>
        <div className={styles.tools}>
          <h3 className={styles.label}>{worksWith}</h3>
          <ul role="list">
            {tools.map((tool) => <li key={tool}><ToolMark name={tool} /><span>{tool}</span></li>)}
          </ul>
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
