import Image from "next/image";
import Appear from "@/components/motion/Appear/Appear";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import IconButton from "@/components/ui/IconButton/IconButton";
import Section from "@/components/ui/Section/Section";
import { departments } from "@/data/departments";
import { block, blocksByTag, homeSection } from "@/lib/content";
import SectionHead from "../../shared/SectionHead/SectionHead";
import NotSureTile from "./NotSureTile";
import styles from "./ProblemTiles.module.css";
import { Arrow } from "@/components/ui/Arrow/Arrow";

const SIZES = "(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 360px";

// Section 4: "Our solutions". Five department tiles (prototype deptTile) and the "Not sure yet" tile that opens
// Vox. Owner, Dec 8, 2026: the section label is the heading, the former heading is the line under it, and each
// card shows its name with one short line (no numbers or description; the text stays in data/).
export default function ProblemTiles() {
  const s = homeSection(4);
  const links = blocksByTag(s, "a.icard");
  const heading = block(s, "h3", 5).text;
  const tile = block(s, "button.icard").text; // "→ 06 / Not sure yet <heading> <text>"
  const notSure = { label: tile.slice(tile.indexOf("/") + 1, tile.indexOf(heading)).trim(), heading };
  return (
    <Section>
      <SectionHead layout="row" title={block(s, "span.eb2").text} lead={block(s, "h2.big").text} />
      <Frame className={styles.grid} data-carousel>
        {departments.map((d, i) => (
          <Appear key={d.id} delay={Math.min(i, 10) * 70} className={styles.cell}>
            <Card href={links[i].href} className={styles.tile}>
              <span className={styles.media}>
                <Image src={d.homeImage} alt="" fill sizes={SIZES} className={styles.img} />
                <IconButton tone="light" className={styles.arrow}>
                  <Arrow />
                </IconButton>
              </span>
              <h3 className={styles.title}>{d.name}</h3>
              {/* The homepage line for each department (owner, Dec 11, 2026); department pages keep d.pain. */}
              <p className={styles.text}>{block(s, "h3", i).text}</p>
            </Card>
          </Appear>
        ))}
        <Appear delay={departments.length * 70} className={styles.cell}>
          <NotSureTile label={notSure.label} heading={notSure.heading} sizes={SIZES} />
        </Appear>
      </Frame>
    </Section>
  );
}
