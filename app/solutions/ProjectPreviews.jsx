import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { caseStudyById, caseStudyHref, caseStudyText } from "@/data/caseStudies";
import { caseStudyPageByProject } from "@/data/caseStudyDetails";
import { projectsText as T } from "@/data/projects";
import { projectScenes } from "./ProjectScenes";
import styles from "./projectPreviews.module.css";

// Case study previews. Only projects with a written case study (data/caseStudies.js or data/caseStudyDetails.js)
// are shown, and each opens its detail page. Projects without one are hidden (owner, Dec 7, 2026).

export function projectHref(id) {
  if (caseStudyById[id]) return caseStudyHref(id);
  const detail = caseStudyPageByProject[id];
  return detail ? `/solutions/${detail.slug}` : null;
}

// The project's photograph, or its line drawing when it has none.
export function ProjectVisual({ project, sizes, className }) {
  const Scene = projectScenes[project.id];
  return (
    <div className={className} aria-hidden="true">
      {project.image ? <Image alt="" fill sizes={sizes} src={project.image} /> : <svg viewBox="0 0 400 220" focusable="false"><Scene /></svg>}
    </div>
  );
}

export default function ProjectPreviews({ projects: all, threeAcross = false, carousel = true }) {
  const projects = all.filter(({ id }) => projectHref(id));
  if (!projects.length) return null;
  return (
    <ul className={`${styles.list} ${threeAcross ? styles.three : ""}`.trim()} role="list" data-carousel={carousel ? "" : undefined} data-carousel-label={carousel ? T.title : undefined}>
      {projects.map((project) => {
        const href = projectHref(project.id);
        return (
          <li key={project.id} className={styles.card} data-project={project.id} data-linked="">
            <ProjectVisual project={project} className={styles.preview} sizes="(min-width: 1200px) 265px, (min-width: 810px) 33vw, (min-width: 600px) 50vw, 100vw" />
            <div className={styles.body}>
              <h3><Link href={href} className={styles.stretch}>{project.name}</Link></h3>
              <p className={styles.description}>{project.description}</p>
              <span className={styles.more} aria-hidden="true">{caseStudyText.view} <Arrow /></span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
