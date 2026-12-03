import { articles, pageSize } from "@/data/blog";

export const articleBySlug = (slug) => articles.find((article) => article.slug === slug);

// Reading time from the article's own words, at 200 words a minute.
export function readingMinutes(article) {
  const words = [article.subtitle, ...article.body].join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

// How many cards the listing shows for ?show=…: whole batches, never fewer than one or more than there are.
export function visibleCount(show) {
  const asked = Number.parseInt([show].flat()[0], 10) || pageSize;
  const batches = Math.max(1, Math.ceil(asked / pageSize));
  return Math.min(articles.length, batches * pageSize);
}
