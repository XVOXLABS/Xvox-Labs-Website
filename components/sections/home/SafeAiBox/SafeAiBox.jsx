import Image from "next/image";
import Appear from "@/components/motion/Appear/Appear";
import Button from "@/components/ui/Button/Button";
import Section from "@/components/ui/Section/Section";
import { agents } from "@/data/agents";
import { block, blocksByTag, homeSection } from "@/lib/content";
import RevealWords from "../../shared/RevealWords/RevealWords";
import styles from "./SafeAiBox.module.css";

const sage = agents.find((a) => a.id === "sage");

// Section 10: "Your data, your rules, your approval." The prototype's dark Safe AI panel (safeBox):
// ticks, two buttons, and Sage with its "check passed" card.
// ticks (homepage only, Dec 11, 2026): [bold lead-in, rest] pairs that replace the li blocks.
export default function SafeAiBox({ className, ticks }) {
  const s = homeSection(10);
  const [trust, review] = blocksByTag(s, "a.btn");
  return (
    <Section className={className}>
      <Appear className={styles.box} data-surface="dark">
        <div className={styles.copy}>
          <h2 className={styles.title}>
            <RevealWords text={block(s, "h2").text} tone="dark" />
          </h2>
          <ul className={styles.ticks}>
            {ticks
              ? ticks.map(([lead, rest]) => (
                  <li key={lead}>
                    <span>
                      <strong>{lead}</strong> {rest}
                    </span>
                  </li>
                ))
              : blocksByTag(s, "li").map((li) => <li key={li.text}>{li.text}</li>)}
          </ul>
          <div className={styles.actions}>
            <Button href={trust.href} variant="accent" className={styles.go}>
              {trust.text}
            </Button>
            <Button href={review.href} variant="secondary">
              {review.text}
            </Button>
          </div>
        </div>
        <div className={styles.figure}>
          <span className={styles.sage}>
            <Image src={sage.image} alt="" width={620} height={602} sizes="240px" className={styles.sageImg} />
          </span>
          <div className={styles.card}>
            <b>{block(s, "b").text}</b>
            <span>{block(s, "span").text}</span>
            <span className={styles.dot} aria-hidden="true" />
          </div>
        </div>
      </Appear>
    </Section>
  );
}
