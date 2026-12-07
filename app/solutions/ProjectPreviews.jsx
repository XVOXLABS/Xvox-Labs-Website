import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { caseStudyById, caseStudyHref, caseStudyText } from "@/data/caseStudies";
import { caseStudyPageByProject } from "@/data/caseStudyDetails";
import { projectsText as T } from "@/data/projects";
import { projectScenes } from "./ProjectScenes";
import styles from "./projectPreviews.module.css";

// Case study previews. Only projects with a written case study (data/caseStudies.js or data/caseStudyDetails.js)
// are shown, and each opens its detail page. Projects without one are hidden (owner, Dec 7, 2026), not marked "Coming Soon".
export default function ProjectPreviews({ projects: all, threeAcross = false }) {
  const projects = all.filter(({ id }) => caseStudyById[id] || caseStudyPageByProject[id]);
  if (!projects.length) return null;
  return (
    <ul className={`${styles.list} ${threeAcross ? styles.three : ""}`.trim()} role="list" data-carousel data-carousel-label={T.title}>
      {projects.map((project) => {
        const Scene = projectScenes[project.id];
        const study = caseStudyById[project.id];
        const detail = caseStudyPageByProject[project.id];
        const href = study ? caseStudyHref(project.id) : detail ? `/solutions/${detail.slug}` : null;
        return (
          <li key={project.id} className={styles.card} data-project={project.id} data-linked={href ? "" : undefined}>
            <div className={styles.preview} aria-hidden="true">
              {project.image ? (
                <Image
                  alt=""
                  className={styles.image}
                  fill
                  sizes="(min-width: 1200px) 265px, (min-width: 810px) 33vw, (min-width: 600px) 50vw, 100vw"
                  src={project.image}
                />
              ) : (
                <svg viewBox="0 0 400 220" focusable="false"><Scene /></svg>
              )}
            </div>
            <div className={styles.body}>
              <p className={styles.soon}>{href ? caseStudyText.completed : T.comingSoon}</p>
              <h3>{href ? <Link href={href} className={styles.stretch}>{project.name}</Link> : project.name}</h3>
              <p className={styles.description}>{project.description}</p>
              {href ? <span className={styles.more} aria-hidden="true">{caseStudyText.view} <Arrow /></span> : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
