import Appear from "@/components/motion/Appear/Appear";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { articles, blogText as T, pageSize } from "@/data/blog";
import { visibleCount } from "@/lib/blog";
import { fill } from "@/lib/content";
import BlogCard from "./BlogCard";
import LoadMore from "./LoadMore";
import styles from "./blog.module.css";

export const metadata = { title: "Blog", description: T.description };

// The listing is rendered on the server for the number of articles asked for, so only those are sent.
export default async function Page({ searchParams }) {
  const count = visibleCount((await searchParams).show);
  const next = count < articles.length ? `/blog?show=${count + pageSize}` : null;
  return (
    <>
      <Section>
        <SectionHeader level={1} size="wide" reveal={false} eyebrow={<Category>{T.eyebrow}</Category>} title={T.title} lead={T.lead} />
      </Section>

      <Section className={styles.following}>
        <Frame id="article-grid" className={styles.grid}>
          {articles.slice(0, count).map((article, i) => (
            <Appear key={article.slug} delay={(i % 3) * 70} className={styles.cell}>
              <BlogCard article={article} />
            </Appear>
          ))}
        </Frame>
        <LoadMore
          href={next}
          count={count}
          gridId="article-grid"
          label={T.loadMore}
          loadingLabel={T.loading}
          status={fill(T.shown, { count, total: articles.length })}
        />
      </Section>
    </>
  );
}
