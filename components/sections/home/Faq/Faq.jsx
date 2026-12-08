import Accordion from "@/components/ui/Accordion/Accordion";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { faq } from "@/data/faq";
import { block, homeSection } from "@/lib/content";
import styles from "./Faq.module.css";

export default function Faq() {
  const section = homeSection(14);

  return (
    <Section aria-labelledby="home-faq-title">
      <div className={styles.layout}>
        <SectionHeader
          layout="center"
          size="h2"
          title={<span id="home-faq-title">{block(section, "h2.big").text}</span>}
          lead={block(section, "p.lead").text}
        />
        <Accordion items={faq} numbered={false} defaultOpen={-1} />
      </div>
    </Section>
  );
}
