import { notFound } from "next/navigation";
import { caseStudies, caseStudyById } from "@/data/caseStudies";
import CaseStudy from "../CaseStudy";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudyById[slug];
  if (!study) notFound();
  return { title: `${study.name} case study`, description: study.tagline };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudyById[slug];
  if (!study) notFound();
  return <CaseStudy study={study} />;
}
