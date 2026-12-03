import { notFound } from "next/navigation";
import { articleBySlug } from "@/lib/blog";
import { articles } from "@/data/blog";
import ArticleView from "../ArticleView";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const { title, summary: description } = article;
  return { title, description, openGraph: { title, description, type: "article" } };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
