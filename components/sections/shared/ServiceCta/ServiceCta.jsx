import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { agents } from "@/data/agents";
import { VOX_HREF } from "@/lib/actions";
import { agentImageSize } from "@/lib/agentImages";
import { block } from "@/lib/content";
import styles from "./ServiceCta.module.css";

// Orange, purple and blue.
const MASCOTS = ["scout", "relay", "sage"].map((id) => agents.find((agent) => agent.id === id));

// Closing call to action of the four service category pages (owner's design, Dec 1, 2026): words and
// buttons on a light peach panel with three agent mascots beside them, below them on phones.
export default function ServiceCta({ blocks }) {
  const book = block(blocks, "a.btn");
  // A hyphenated word never breaks at its hyphen.
  const title = block(blocks, "h2").text.split(" ").flatMap((word, i) => [
    i ? " " : "",
    word.includes("-") ? <span key={word} className={styles.whole}>{word}</span> : word,
  ]);
  return (
    <div className={styles.panel}>
      <SectionHeader className={styles.words} title={title} lead={block(blocks, "p.lead").text}
        action={<div className={styles.actions}>
          <Button href={VOX_HREF}>{block(blocks, "button.btn").text}</Button>
          <Button href={book.href} variant="secondary" className={styles.book}>{book.text}</Button>
        </div>} />
      <div className={styles.mascots} aria-hidden="true">
        {MASCOTS.map((agent) => {
          const [width, height] = agentImageSize[agent.id].still;
          return <Image key={agent.id} src={agent.image} alt="" width={width} height={height} unoptimized />;
        })}
      </div>
    </div>
  );
}
