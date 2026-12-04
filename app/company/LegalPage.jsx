import Link from "next/link";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { legalText as T } from "@/data/legal";
import styles from "./legal.module.css";

const TOKEN = /(\{\{[^}]+\}\})/;

// Turns {{text|href}} into a link.
function rich(text) {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("{{")) {
      const [label, href] = part.slice(2, -2).split("|");
      return href.startsWith("/") ? <Link key={i} href={href}>{label}</Link> : <a key={i} href={href}>{label}</a>;
    }
    return part;
  });
}

// Plain legal document: page heading, then one row per section (heading beside its text on wider screens).
export default function LegalPage({ page }) {
  return (
    <>
      <Section>
        <SectionHeader level={1} reveal={false} eyebrow={<Category>{T.eyebrow}</Category>} title={page.title} lead={page.lead} />
      </Section>
      <Section>
        <div>
          {page.sections.map((section) => (
            <section key={section.heading} className={styles.row}>
              <h2>{section.heading}</h2>
              <div className={styles.body}>
                {section.body.map((part, i) => Array.isArray(part)
                  ? <ul key={i}>{part.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
                  : <p key={i}>{rich(part)}</p>)}
              </div>
            </section>
          ))}
          <nav className={styles.related} aria-label={T.relatedLabel}>
            {page.related.map(({ text, href }) => <Link key={href} href={href}>{text}</Link>)}
          </nav>
        </div>
      </Section>
    </>
  );
}
