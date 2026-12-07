import Image from "next/image";
import { projectsText as T } from "@/data/projects";
import { projectScenes } from "./ProjectScenes";
import styles from "./projectPreviews.module.css";

// Static case study previews: nothing here links, opens or reacts to the pointer.
export default function ProjectPreviews({ projects }) {
  return (
    <ul className={styles.list} role="list" data-carousel data-carousel-label={T.title}>
      {projects.map((project) => {
        const Scene = projectScenes[project.id];
        return (
          <li key={project.id} className={styles.card} data-project={project.id}>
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
              <p className={styles.soon}>{T.comingSoon}</p>
              <h3>{project.name}</h3>
              <p className={styles.description}>{project.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
