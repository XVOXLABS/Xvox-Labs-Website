import Link from "next/link";
import Appear from "@/components/motion/Appear/Appear";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import { interactive } from "@/data/pages/home";
import { servicePillars } from "@/data/services";
import { servicesForArea, servicesText } from "@/data/servicesPages";
import { externalProps } from "@/lib/actions";
import { block, blocksByTag, fill, homeSection } from "@/lib/content";
import RevealWords from "../../shared/RevealWords/RevealWords";
import styles from "./ServicePillars.module.css";
import ArrowLabel, { Arrow } from "@/components/ui/Arrow/Arrow";

// Section 8: heading and supporting text side by side, then four service-area cards in a grey frame
// (owner's design, Dec 1, 2026) and the Xvox Studio note (opens the official Studio site).
export default function ServicePillars() {
  const s = homeSection(8);
  const links = blocksByTag(s, "a.pil");
  const note = block(s, "p.note").text;
  const studio = block(s, "a");
  // Extraction joined the link and the next word with a space ("↗ , our"); the prototype has none.
  const [before, rest] = note.split(studio.text);
  const after = rest.replace(/^\s+(?=[,.])/, "");
  const t = interactive.serviceCard;
  return (
    <Section>
      <header className={styles.head}>
        <div>
          <p className={styles.label}>{block(s, "span.eb2").text}</p>
          <h2><RevealWords text={block(s, "h2.big").text} /></h2>
        </div>
        <p className={styles.lead}>{block(s, "p.lead").text}</p>
      </header>
      <Frame className={styles.grid} data-carousel>
        {servicePillars.map((p, i) => {
          const rows = servicesForArea(p.id);
          const headingId = `home-area-${p.id}`;
          return (
            <Appear key={p.id} delay={i * 70} className={styles.cell}>
              <Card as="article" padding="lg" aria-labelledby={headingId} className={styles.card}>
                <p className={styles.meta}>
                  <span className={styles.dot} style={{ background: servicesText.areaDots[p.id] ?? p.color }} aria-hidden="true" />
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <span>{fill(servicesText.serviceCount, { count: rows.length })}</span>
                </p>
                <h3 id={headingId} className={styles.title}>{p.name}</h3>
                <p className={styles.text}>{p.line}</p>
                <ul className={`${styles.rows} ${rows.length > 4 ? styles.paired : ""}`.trim()} role="list">
                  {rows.map((row) => (
                    <li key={row.href}><Link href={row.href}><span>{row.title}</span><Arrow /></Link></li>
                  ))}
                </ul>
                <Button href={links[i].href} className={styles.explore} arrow>{fill(t.explore, p)}</Button>
              </Card>
            </Appear>
          );
        })}
      </Frame>
      <p className={styles.note}>
        {before}
        <Link href={studio.href} {...externalProps(studio.href)}><ArrowLabel>{studio.text}</ArrowLabel></Link>
        {after}
      </p>
    </Section>
  );
}
