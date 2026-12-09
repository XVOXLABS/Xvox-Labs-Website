import Appear from "@/components/motion/Appear/Appear";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { interactive } from "@/data/pages/home";
import { block, blocksByTag, homeSection } from "@/lib/content";
import { linkShown } from "@/lib/visibility";
import RevealWords from "../../shared/RevealWords/RevealWords";
import StepArt from "./StepArt";
import styles from "./HowSteps.module.css";

// Illustration per step, in order.
const ART = ["audit", "build", "live", "support"];

// Section 7: "Audit, build, live. Then we stay on." Four numbered step cards in a grey frame, in an
// uneven grid (owner's design, Dec 9, 2026) and a link to How it works.
export default function HowSteps() {
  const s = homeSection(7);
  const titles = blocksByTag(s, "h4");
  const texts = blocksByTag(s, "p");
  const link = block(s, "a.btn");
  return (
    <Section>
      <SectionHeader layout="row" size="h2" className={styles.head}
        eyebrow={<span className={styles.label}>{block(s, "span.eb2").text}</span>}
        title={<RevealWords text={block(s, "h2.big").text} />} />
      <Frame className={styles.grid}>
        {ART.map((art, i) => (
          <Appear key={titles[i].text} delay={i * 70} className={styles.cell}>
            <Card className={styles.step}>
              <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{titles[i].text}</h3>
              <p className={styles.text}>{texts[i].text}</p>
              <span className={styles.shot}>
                <StepArt kind={art} labels={{ on: interactive.howSteps.toggleLabel, off: interactive.howSteps.toggleOffLabel }} />
              </span>
            </Card>
          </Appear>
        ))}
      </Frame>
      {linkShown(link.href) ? (
        <div>
          <Button href={link.href} variant="secondary">
            {link.text}
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
