import PageHero from "@/components/sections/shared/PageHero/PageHero";
import Section from "@/components/ui/Section/Section";
import { projects, projectsText as T } from "@/data/projects";
import ProjectPreviews from "../solutions/ProjectPreviews";

export const metadata = { title: "Case Studies" };

// Every project that has a written case study (owner, Dec 8, 2026). Linked from the footer only.
export default function CaseStudiesPage() {
  return (
    <>
      <Section>
        <PageHero title={T.title} description={T.listLead} />
      </Section>
      <Section style={{ paddingBlockStart: "calc(var(--section-pad-y) / 2)" }}>
        <ProjectPreviews projects={projects} carousel={false} />
      </Section>
    </>
  );
}
