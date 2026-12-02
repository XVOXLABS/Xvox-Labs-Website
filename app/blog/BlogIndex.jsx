"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import Appear from "@/components/motion/Appear/Appear";
import ArrowLabel from "@/components/ui/Arrow/Arrow";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import { articles, blogText as T, blogTopics, featuredSlug } from "@/data/blog";
import { fill } from "@/lib/content";
import { filterArticles, pageNumbers, paginate } from "@/lib/blog";
import BlogCard from "./BlogCard";
import BlogVisual from "./BlogVisual";
import styles from "./blog.module.css";

// The interactive part of /blog: category chips, search, the featured article, the article grid and pagination.
export default function BlogIndex() {
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef(null);
  const moved = useRef(false);

  const matches = useMemo(() => filterArticles(articles, { topic, query }), [topic, query]);
  // The featured article leads the unfiltered page; with a filter or a search every match is listed.
  const featured = topic === "all" && !query.trim() ? articles.find((a) => a.slug === featuredSlug) : null;
  const list = featured ? matches.filter((a) => a !== featured) : matches;
  const { pages, current, items } = paginate(list, page);

  // After a page change the list comes back into view.
  useEffect(() => {
    if (!moved.current) return;
    listRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [current]);

  const choose = (id) => { setTopic(id); setPage(1); };
  const go = (n) => { moved.current = true; setPage(n); };
  const clear = () => { setTopic("all"); setQuery(""); setPage(1); };

  return (
    <>
      <Section className={styles.toolbarSection}>
        <div className={styles.toolbar}>
          <div className={styles.chips} role="group" aria-label={T.filtersLabel}>
            {[{ id: "all", label: T.all }, ...blogTopics].map(({ id, label }) => (
              <button key={id} type="button" className={styles.chip} aria-pressed={topic === id} onClick={() => choose(id)}>{label}</button>
            ))}
          </div>
          <label className={styles.search}>
            <Search size={16} strokeWidth={2} aria-hidden="true" focusable="false" />
            <span className="sr-only">{T.searchLabel}</span>
            <input type="search" value={query} placeholder={fill(T.searchPlaceholder, { count: articles.length })}
              onChange={(event) => { setQuery(event.target.value); setPage(1); }} autoComplete="off" />
          </label>
        </div>
        <p className="sr-only" role="status">{fill(T.results, { count: matches.length })}</p>
      </Section>

      {featured ? (
        <Section className={styles.following}>
          <Appear>
            <Frame>
              <Card padding="md" className={styles.featured}>
                <BlogVisual kind={featured.visual} className={styles.featuredVisual} />
                <div className={styles.featuredBody}>
                  <p className={styles.kicker}>{T.featured} · {featured.category}</p>
                  <h2 className={styles.featuredTitle}>{featured.title}</h2>
                  <p className={styles.featuredSummary}>{featured.summary}</p>
                  <div className={styles.featuredFoot}>
                    <Button href={`/blog/${featured.slug}`} arrow>{T.readArticle}</Button>
                    <span className={styles.meta}>{T.author} · {fill(T.minutes, { count: featured.minutes })}</span>
                  </div>
                </div>
              </Card>
            </Frame>
          </Appear>
        </Section>
      ) : null}

      <Section className={styles.following}>
        <div ref={listRef} className={styles.listAnchor}>
          <SectionHead eyebrow={T.latestEyebrow} title={T.latestTitle} />
        </div>
        {items.length ? (
          <Frame className={styles.grid}>
            {items.map((article, i) => (
              <Appear key={`${topic}-${query}-${current}-${article.slug}`} delay={(i % 3) * 70} className={styles.cell}>
                <BlogCard article={article} />
              </Appear>
            ))}
          </Frame>
        ) : (
          <Frame>
            <div className={styles.empty}>
              <p>{T.empty}</p>
              <Button variant="secondary" onClick={clear}>{T.clear}</Button>
            </div>
          </Frame>
        )}
        {pages > 1 ? (
          <nav className={styles.pagination} aria-label={T.pagination}>
            <button type="button" className={styles.page} aria-label={T.previous} disabled={current === 1} onClick={() => go(current - 1)}><ChevronLeft size={16} aria-hidden="true" /></button>
            {pageNumbers(current, pages).map((n, i) => n === "gap" ? <span key={`gap${i}`} className={styles.gap} aria-hidden="true">…</span> : (
              <button key={n} type="button" className={styles.page} aria-current={n === current ? "page" : undefined} aria-label={`Page ${n}`} onClick={() => go(n)}>{n}</button>
            ))}
            <button type="button" className={styles.page} aria-label={T.next} disabled={current === pages} onClick={() => go(current + 1)}><ChevronRight size={16} aria-hidden="true" /></button>
          </nav>
        ) : null}
      </Section>
    </>
  );
}
