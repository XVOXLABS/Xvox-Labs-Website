import Link from "next/link";
import PageHero from "@/components/sections/shared/PageHero/PageHero";
import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import PictureCard from "./PictureCard";
import { solutionPicture } from "./solutionPictures";
import cards from "./pictureCard.module.css";
import SolutionStagger from "./SolutionStagger";
import styles from "./departmentReference.module.css";
import { Arrow } from "@/components/ui/Arrow/Arrow";

// A section below the cards: the reference's content width and vertical spacing.
export function DepartmentSection({ variant, children }) {
  return (
    <section className={`${styles.section} ${styles[variant] ?? ""}`}>
      <div className={`${styles.wrap} ${styles.stack}`}>{children}</div>
    </section>
  );
}

// Section heading with the word reveal.
export function DepartmentHead({ title }) {
  return (
    <SectionHeader
      level={2}
      size="h2"
      className={styles.head}
      title={<RevealWords text={title} />}
    />
  );
}

// Links to the other departments (the reference's white bordered chips).
export function DepartmentChips({ links }) {
  return (
    <div className={styles.chips}>
      {links.map(({ href, name }) => (
        <Link key={href} href={href} className={styles.chip}>
          {name}
          <Arrow />
        </Link>
      ))}
    </div>
  );
}

// Closing call to action (.closing): a top line and centred text, without a card.
export function DepartmentClosing({ title, lead, children }) {
  return (
    <div className={styles.closingBox}>
      <h2>
        <RevealWords text={title} />
      </h2>
      <p>{lead}</p>
      <div className={styles.closingActions}>{children}</div>
    </div>
  );
}

// Department page top: the shared centred hero (Dec 8, 2026), then the solution picture cards.
export default function DepartmentReference({ breadcrumbs, title, lead, visual, solutions, children }) {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <PageHero breadcrumbs={breadcrumbs} title={title} description={lead} actions={children} visual={visual} />
        </div>
      </section>

      <section className={styles.solutions}>
        <div className={styles.wrap}>
          <SolutionStagger className={cards.grid} data-carousel>
            {solutions.filter(({ slug }) => solutionPicture(slug)).map((solution, i) => (
              <PictureCard key={solution.slug} href={solution.href} image={solutionPicture(solution.slug)} title={solution.title} text={solution.description} style={{ "--i": Math.min(i, 10) }} />
            ))}
          </SolutionStagger>
        </div>
      </section>
    </>
  );
}
