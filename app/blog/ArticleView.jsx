import Link from "next/link";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Section from "@/components/ui/Section/Section";
import { blogText as T } from "@/data/blog";
import { fill } from "@/lib/content";
import { readingMinutes } from "@/lib/blog";
import BlogVisual from "./BlogVisual";
import styles from "./blog.module.css";

// One article: banner, category and reading time, heading, subheading, the text and the way back.
export default function ArticleView({ article }) {
  return (
    <Section className={styles.articleSection}>
      <article className={styles.article}>
        <BlogVisual kind={article.visual} className={styles.banner} />
        <p className={styles.articleMeta}>
          <span className={styles.tag}>{article.category}</span>
          <span>{fill(T.minutes, { count: readingMinutes(article) })}</span>
        </p>
        <h1 className={styles.articleTitle}>{article.title}</h1>
        <p className={styles.subtitle}>{article.subtitle}</p>
        <div className={styles.reading}>
          {article.body.map((text) => <p key={text}>{text}</p>)}
        </div>
        <Link href="/blog" className={styles.back}><ArrowLabel>{T.back}</ArrowLabel></Link>
      </article>
    </Section>
  );
}
