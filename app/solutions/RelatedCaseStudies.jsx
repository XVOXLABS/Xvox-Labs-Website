import Link from "next/link";
import { caseStudyText } from "@/data/caseStudies";
import { projectsText as T } from "@/data/projects";
import { ProjectVisual, projectHref } from "./ProjectPreviews";
import styles from "./relatedCaseStudies.module.css";

// The related case studies of one solution, as a grid of soft cards after the owner's reference
// (Dec 8, 2026): one card fills the width; two, three or four share it, with the picture below or above the
// words in turn. Below 810px more than one card is a one-card carousel.
const LAYOUTS = { 1: "one", 3: "three", 4: "four" };

export default function RelatedCaseStudies({ projects }) {
  const many = projects.length > 1;
  const sizes = many ? "(min-width: 810px) 560px, 100vw" : "(min-width: 810px) 760px, 100vw";
  return (
    <ul
      className={`${styles.grid} ${styles[LAYOUTS[projects.length]] ?? ""}`.trim()}
      role="list"
      data-carousel={many ? "" : undefined}
      data-carousel-label={many ? T.relatedTitle : undefined}
    >
      {projects.map((project) => (
        <li key={project.id} data-project={project.id}>
          <Link href={projectHref(project.id)} className={styles.card} aria-labelledby={`study-${project.id}`} aria-describedby={`study-${project.id}-text`}>
            <div className={styles.body}>
              <h3 id={`study-${project.id}`}>{project.name}</h3>
              <p id={`study-${project.id}-text`}>{project.description}</p>
            </div>
            <ProjectVisual project={project} className={`${styles.visual} ${project.image ? styles.photo : styles.drawing}`} sizes={sizes} />
            {/* The button sits at the foot of every card (owner, Dec 11, 2026) */}
            <div className={styles.foot}>
              <span className={styles.more}>{caseStudyText.view}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
