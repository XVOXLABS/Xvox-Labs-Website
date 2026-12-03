import Link from "next/link";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import { blogText as T } from "@/data/blog";
import { fill } from "@/lib/content";
import { readingMinutes } from "@/lib/blog";
import BlogVisual from "./BlogVisual";
import styles from "./blog.module.css";

// Article card: picture, category, title (the whole card is its link), summary, author and reading time.
export default function BlogCard({ article }) {
  return (
    <article className={styles.card}>
      <BlogVisual kind={article.visual} />
      <span className={styles.tag}>{article.category}</span>
      <h2 className={styles.cardTitle}><Link href={`/blog/${article.slug}`} className={styles.stretch}>{article.title}</Link></h2>
      <p className={styles.summary}>{article.summary}</p>
      <div className={styles.foot}>
        <span>{T.author} · {fill(T.minutes, { count: readingMinutes(article) })}</span>
        <span className={styles.read} aria-hidden="true"><ArrowLabel direction="right">{T.readArticle}</ArrowLabel></span>
      </div>
    </article>
  );
}
