import Link from "next/link";
import Marquee from "@/components/motion/Marquee/Marquee";
import { itemTypes, items } from "@/data/marketplace";
import styles from "./marketplaceHero.module.css";

// Marketplace hero picture: the real products moving past in two rows, in opposite directions. A row waits
// under the pointer so a product can be opened. Hidden from screen readers and not in the tab order,
// because the full list with search and filters follows directly below.
// One of each type in turn, so the colours are mixed from the first look
const groups = Object.keys(itemTypes).map((type) => items.filter((item) => item.type === type));
const mixed = items.flatMap((_, i) => groups.map((group) => group[i]).filter(Boolean));
const ROWS = [mixed.filter((_, i) => i % 2 === 0), mixed.filter((_, i) => i % 2 === 1)];

export default function MarketplaceHeroArt() {
  return (
    <div className={styles.shelf} data-visual="marketplace" aria-hidden="true">
      {ROWS.map((row, i) => (
        <Marquee key={i} duration={i ? 80 : 70} reverse={i === 1} inertCopy={false} className={styles.row}>
          {row.map((item) => {
            const type = itemTypes[item.type];
            return (
              <Link key={item.id} href={`/marketplace/${item.id}`} tabIndex={-1} className={styles.product} data-control="button">
                <span className={styles.glyph} style={{ "--tint": `var(--tint-${type.tint})` }}>{type.glyph}</span>
                <span className={styles.words}>
                  <b>{item.name}</b>
                  <small>{type.name}</small>
                </span>
              </Link>
            );
          })}
        </Marquee>
      ))}
    </div>
  );
}
