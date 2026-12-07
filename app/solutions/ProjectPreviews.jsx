import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { caseStudyById, caseStudyHref, caseStudyText } from "@/data/caseStudies";
import { projectsText as T } from "@/data/projects";
import { projectScenes } from "./ProjectScenes";
import styles from "./projectPreviews.module.css";

// Case study previews. A project with a written case study (data/caseStudies.js) opens its detail page; the
// others stay static and say "Coming Soon".
export default function ProjectPreviews({ projects, threeAcross = false }) {
  return (
    <ul className={`${styles.list} ${threeAcross ? styles.three : ""}`.trim()} role="list" data-carousel data-carousel-label={T.title}>
      {projects.map((project) => {
        const Scene = projectScenes[project.id];
        const study = caseStudyById[project.id];
        return (
          <li key={project.id} className={styles.card} data-project={project.id} data-linked={study ? "" : undefined}>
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
              <p className={styles.soon}>{study ? study.status : T.comingSoon}</p>
              <h3>{study ? <Link href={caseStudyHref(project.id)} className={styles.stretch}>{project.name}</Link> : project.name}</h3>
              <p className={styles.description}>{project.description}</p>
              {study ? <span className={styles.more} aria-hidden="true">{caseStudyText.view} <Arrow /></span> : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
