import Link from "next/link";
import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { caseStudies, caseStudyHref, caseStudyText as T } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { ProjectVisual } from "./ProjectPreviews";
import styles from "./selectedWork.module.css";

// The website design case studies as a portfolio: large previews, two to a row (owner, Dec 8, 2026).
export default function SelectedWork({ headClassName }) {
  return (
    <>
      <SectionHeader level={2} size="h2" className={headClassName} title={<RevealWords text={T.selectedTitle} />} lead={T.selectedLead} />
      <ul className={styles.grid} role="list">
        {caseStudies.map((study) => (
          <li key={study.id}>
            <Link href={caseStudyHref(study.id)} className={styles.card} aria-labelledby={`work-${study.id}`} aria-describedby={`work-${study.id}-category`}>
              <ProjectVisual project={projects.find(({ id }) => id === study.id)} className={styles.visual} sizes="(min-width: 1100px) 540px, (min-width: 810px) 50vw, 100vw" />
              <span className={styles.body}>
                <span>
                  <h3 id={`work-${study.id}`}>{study.name}</h3>
                  <span id={`work-${study.id}-category`} className={styles.category}>{study.industry}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true"><Arrow /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
