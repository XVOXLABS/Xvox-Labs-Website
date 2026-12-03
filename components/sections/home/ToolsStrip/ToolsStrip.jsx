import Image from "next/image";
import Marquee from "@/components/motion/Marquee/Marquee";
import { toolRows } from "@/data/tools";
import { block, homeSection } from "@/lib/content";
import styles from "./ToolsStrip.module.css";

// A row is repeated until each half of the loop holds about this many tiles, so it is wider than any screen;
// only the first set is read by assistive technology (Marquee hides its own copy as well).
const TILES = 21;
// Loop time of a row of that many tiles. Other lengths are scaled, so both rows keep the same speed.
const DURATION = [46, 52];

// A tool's square icon, or a partner's own logo (a record with a size) fitted into a wider area. Partner logos
// are shown without a name underneath, so the name is the picture's text alternative.
function Logo({ name, logo, width, height, box }) {
  if (!box) {
    return (
      <span className={styles.logo}>
        <Image src={`/brand/tools/${logo}.svg`} alt="" width={26} height={26} unoptimized draggable={false} />
      </span>
    );
  }
  return (
    <span className={`${styles.logo} ${styles.brand}`}>
      <Image src={`/brand/clients/${logo}.png`} alt={name} width={width} height={height} unoptimized draggable={false} style={{ "--w": box[0], "--h": box[1] }} />
    </span>
  );
}

// Section 3: "Works inside the tools you already use". Two rows moving in opposite directions.
// The homepage passes its client logos as the rows; the solution detail pages show the tools with their own
// heading.
export default function ToolsStrip({ title, rows = toolRows }) {
  const label = (title ?? block(homeSection(2), "div.mq-l").text).replace(/\.$/, "");
  return (
    <section className={styles.strip} aria-labelledby="tools-label">
      <h2 id="tools-label" className={styles.label}>
        {label}.
      </h2>
      <div className={styles.rows}>
        {rows.map((row, index) => {
          const sets = Math.ceil(TILES / row.length);
          const duration = Math.round((DURATION[index] * row.length * sets * 10) / TILES) / 10;
          return (
            <Marquee key={index} label={`${label}, row ${index + 1}`} duration={duration} reverse={index === 1} inertCopy={false} className={styles.lane}>
              {Array.from({ length: sets }, (_, set) => (
                <span key={set} className={styles.set} aria-hidden={set ? "true" : undefined} data-repeat={set ? "true" : undefined}>
                  {row.map((item) => (
                    <span key={item.name} className={styles.tile} data-tone={item.tone}>
                      <Logo {...item} />
                      {item.box ? null : <span className={styles.name}>{item.name}</span>}
                    </span>
                  ))}
                </span>
              ))}
            </Marquee>
          );
        })}
      </div>
    </section>
  );
}
