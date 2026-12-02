import Link from "next/link";
import Appear from "@/components/motion/Appear/Appear";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import { blogText as T } from "@/data/blog";
import { fill } from "@/lib/content";
import { relatedArticles } from "@/lib/blog";
import BlogCard from "./BlogCard";
import BlogVisual from "./BlogVisual";
import styles from "./blog.module.css";

// One article: header card with the picture, a reading column, the call to action and related articles.
export default function ArticleView({ article }) {
  const paragraphs = article.body ?? [article.summary];
  const meta = [article.date, fill(T.minutes, { count: article.minutes })].filter(Boolean).join(" · ");
  return (
    <>
      <Section className={styles.articleTop}>
        <Appear>
          <Frame>
            <Card padding="lg" className={styles.articleHead}>
              <div className={styles.articleCopy}>
                <Link href="/blog" className={styles.back}><ArrowLabel>{T.back}</ArrowLabel></Link>
                <div className={styles.articleTitleBlock}>
                  <span className={styles.tag}>{article.category}</span>
                  <h1 className={styles.articleTitle}>{article.title}</h1>
                </div>
                <p className={styles.meta}>{meta}</p>
              </div>
              <BlogVisual kind={article.visual} className={styles.articleVisual} />
            </Card>
          </Frame>
        </Appear>
      </Section>

      <Section className={styles.following}>
        <Appear className={styles.reading}>
          {paragraphs.map((text) => <p key={text}>{text}</p>)}
          {article.body ? null : <p className={styles.soon}>{T.comingSoon}</p>}
        </Appear>
        <Appear className={styles.reading}>
          <Frame>
            <Card padding="lg" className={styles.cta}>
              <div>
                <p className={styles.ctaLabel}>{T.ctaLabel}</p>
                <p className={styles.ctaText}>{T.ctaText}</p>
              </div>
              <Button href={T.ctaHref} className={styles.ctaButton}>{T.ctaButton}</Button>
            </Card>
          </Frame>
        </Appear>
      </Section>

      <Section className={styles.following}>
        <SectionHead eyebrow={T.relatedEyebrow} title={T.relatedTitle} />
        <Frame className={styles.grid}>
          {relatedArticles(article).map((item, i) => (
            <Appear key={item.slug} delay={i * 70} className={styles.cell}><BlogCard article={item} /></Appear>
          ))}
        </Frame>
      </Section>
    </>
  );
}
