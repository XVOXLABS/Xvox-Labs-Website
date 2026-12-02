import { articles, featuredSlug, pageSize } from "@/data/blog";

export const articleBySlug = (slug) => articles.find((article) => article.slug === slug);

// Articles matching a topic chip ("all" for every article) and a search text (title, summary or category).
export function filterArticles(list, { topic = "all", query = "" } = {}) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((article) => {
    if (topic !== "all" && article.topic !== topic) return false;
    const text = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

// One page of a list, with the page number kept inside the available pages.
export function paginate(list, page, size = pageSize) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(Math.max(1, page), pages);
  return { pages, current, items: list.slice((current - 1) * size, current * size) };
}

// Page numbers with gaps: 1 2 3 … 6
export function pageNumbers(current, pages) {
  if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, pages, current - 1, current, current + 1]);
  const sorted = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}

// Related articles: the ones named on the article, otherwise the next three in order.
export function relatedArticles(article) {
  if (article.related) return article.related.map(articleBySlug).filter(Boolean);
  const index = articles.indexOf(article);
  return [1, 2, 3].map((step) => articles[(index + step) % articles.length]).filter((a) => a !== article);
}

export const featuredArticle = () => articleBySlug(featuredSlug);
