import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { caseStudyText } from "@/data/caseStudies";
import { projectsText as T } from "@/data/projects";
import CardCarousel from "./CardCarousel";
import { ProjectVisual, projectHref } from "./ProjectPreviews";
import styles from "./relatedCaseStudies.module.css";

// The related case studies of one solution: one card fills the width, two share it, three or more scroll in a
// carousel. Below 810px more than one card is always a one-card carousel.
export default function RelatedCaseStudies({ projects }) {
  const count = projects.length === 1 ? "one" : projects.length === 2 ? "two" : "many";
  const sizes = count === "one" ? "(min-width: 810px) 640px, 100vw" : count === "two" ? "(min-width: 810px) 560px, 100vw" : "(min-width: 1100px) 370px, (min-width: 810px) 50vw, 100vw";
  return (
    <CardCarousel label={T.title} count={count}>
      {projects.map((project) => (
        <li key={project.id} data-project={project.id}>
          <Link href={projectHref(project.id)} className={styles.card} aria-labelledby={`study-${project.id}`} aria-describedby={`study-${project.id}-text`}>
            <div className={styles.body}>
              <h3 id={`study-${project.id}`}>{project.name}</h3>
              <p id={`study-${project.id}-text`}>{project.description}</p>
              <span className={styles.more}>{caseStudyText.view} <Arrow /></span>
            </div>
            <ProjectVisual project={project} className={styles.visual} sizes={sizes} />
          </Link>
        </li>
      ))}
    </CardCarousel>
  );
}
