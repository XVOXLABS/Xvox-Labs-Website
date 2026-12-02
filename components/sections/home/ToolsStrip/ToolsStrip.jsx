import Image from "next/image";
import Marquee from "@/components/motion/Marquee/Marquee";
import { toolRows } from "@/data/tools";
import { block, homeSection } from "@/lib/content";
import styles from "./ToolsStrip.module.css";

// Seven tools per row are repeated so each half of the loop is wider than any screen; only the first set is
// read by assistive technology (Marquee hides its own copy as well).
const SETS = 3;

// Section 3: "Works inside the tools you already use". Two rows moving in opposite directions.
export default function ToolsStrip() {
  const label = block(homeSection(2), "div.mq-l").text;
  return (
    <section className={styles.strip} aria-labelledby="tools-label">
      <h2 id="tools-label" className={styles.label}>
        {label}.
      </h2>
      <div className={styles.rows}>
        {toolRows.map((row, index) => (
          <Marquee key={index} label={`${label}, row ${index + 1}`} duration={index ? 52 : 46} reverse={index === 1} inertCopy={false} className={styles.lane}>
            {Array.from({ length: SETS }, (_, set) => (
              <span key={set} className={styles.set} aria-hidden={set ? "true" : undefined} data-repeat={set ? "true" : undefined}>
                {row.map(({ name, logo }) => (
                  <span key={name} className={styles.tile}>
                    <span className={styles.logo}>
                      <Image src={`/brand/tools/${logo}.svg`} alt="" width={26} height={26} unoptimized draggable={false} />
                    </span>
                    <span className={styles.name}>{name}</span>
                  </span>
                ))}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
