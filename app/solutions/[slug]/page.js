import { notFound } from "next/navigation";
import { solutionsBySlug } from "@/data/solutionsPages";
import { DepartmentSections, DetailSections } from "../SolutionsSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...solutionsBySlug.keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = solutionsBySlug.get(slug);
  if (!entry) notFound();
  if (entry.hash.startsWith("#dept-")) return { title: entry.title };
  // Detail pages: the one-liner under the page heading, word for word, as the description, plus canonical and
  // Open Graph (noindex stays site-wide)
  const description = entry.record.description ?? entry.record.summary;
  return {
    title: entry.title,
    description,
    alternates: { canonical: entry.href },
    openGraph: { title: entry.title, description, url: entry.href },
  };
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const entry = solutionsBySlug.get(slug);
  if (!entry) notFound();
  return entry.hash.startsWith("#dept-") ? <DepartmentSections entry={entry} /> : <DetailSections entry={entry} />;
}
