import Section from "@/components/ui/Section/Section";
import { interactive } from "@/data/pages/home";
import { block, homeSection } from "@/lib/content";
import BuyingLadder from "../../shared/BuyingLadder/BuyingLadder";
import SectionHead from "../../shared/SectionHead/SectionHead";
import styles from "./WaysToBuy.module.css";

// Section 12: "From a free plan to fully run for you." (owner's designs, Dec 1, 2026). The cards come from
// data/pricing.js through BuyingLadder.
export default function WaysToBuy() {
  const s = homeSection(12);
  return (
    <Section containerClassName={styles.container}>
      <SectionHead layout="row" className={styles.head} eyebrow={block(s, "span.eb2").text} title={block(s, "h2.big").text}
        lead={interactive.ladderLead} />
      <BuyingLadder about={interactive.ladderAbout} overrides={interactive.ladderSteps} />
    </Section>
  );
}
