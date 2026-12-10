import Link from "next/link";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import PageHero from "@/components/sections/shared/PageHero/PageHero";
import ServiceCta from "@/components/sections/shared/ServiceCta/ServiceCta";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { areasInOrder, hasServicePage, safeReview as safe, serviceDetailHref, serviceDetailText, servicesForArea, servicesText as T } from "@/data/servicesPages";
import { VOX_HREF, externalProps } from "@/lib/actions";
import { block, blocksByTag, fill } from "@/lib/content";
import ServiceFragments from "./ServiceFragments";
import ServiceBooking from "./ServiceBooking";
import ServiceHero from "./heroes/ServiceHero";
import styles from "./services.module.css";
import ArrowLabel, { Arrow } from "@/components/ui/Arrow/Arrow";

function section(entry, index) {
  return entry.sections.find((part) => part.index === index).blocks;
}

function Closing({ blocks, className }) {
  const book = block(blocks, "a.btn");
  return (
    <Section className={className}>
      <SectionHeader layout="closing" title={block(blocks, "h2").text} lead={block(blocks, "p.lead").text}
          action={<div className={styles.actions}>
            <Button href={VOX_HREF}>{block(blocks, "button.btn").text}</Button>
            <Button href={book.href} variant="secondary">{book.text}</Button>
          </div>} />
    </Section>
  );
}

export function Hub({ entry }) {
  const hero = section(entry, 0);
  const studio = section(entry, 2);
  const ready = section(entry, 3);
  const browse = block(ready, "a.btn");
  return (
    <>
      <Section>
        <PageHero
          eyebrow={block(hero, "span.eyebrow").text}
          title={entry.title}
          description={T.hubLead}
          visual={<ServiceHero id="hub" />}
        />
      </Section>
      <Section className={styles.following}>
        <Frame className={styles.areas} data-carousel>
          {areasInOrder.map(({ href, record }, index) => {
            const rows = servicesForArea(record.id);
            const headingId = `area-${record.id}`;
            return (
              <Card as="article" key={href} padding="lg" aria-labelledby={headingId} className={styles.areaCard}>
                <p className={styles.areaMeta}>
                  <span className={styles.areaDot} style={{ background: T.areaDots[record.id] ?? record.color }} aria-hidden="true" />
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <span>{fill(T.serviceCount, { count: rows.length })}</span>
                </p>
                <h2 id={headingId}>{record.name}</h2>
                <p className={styles.muted}>{record.line}</p>
                <ul className={`${styles.areaRows} ${rows.length > 4 ? styles.areaRowsPaired : ""}`.trim()} role="list">
                  {rows.map((row) => (
                    <li key={row.href}><Link href={row.href}><span>{row.title}</span><Arrow /></Link></li>
                  ))}
                </ul>
                <Button href={href} className={styles.areaExplore} arrow>{fill(T.explore, record)}</Button>
              </Card>
            );
          })}
        </Frame>
        <Card href={block(studio, "a.studio").href} className={styles.studio} {...externalProps(block(studio, "a.studio").href)}>
          <div>
            <Category dot={false}>{T.sisterCompany}</Category>
            <h2><ArrowLabel>{block(studio, "h3").text}</ArrowLabel></h2>
            <p className={styles.muted}>{block(studio, "p.muted").text}</p>
          </div>
          <span className={styles.arrow} aria-hidden="true"><Arrow /></span>
        </Card>
      </Section>
      <Section className={styles.following}>
        <SectionHead eyebrow={block(ready, "span.eyebrow").text} title={block(ready, "h2.big").text}
          action={<Button href={browse.href}>{browse.text}</Button>} />
      </Section>
      <Closing blocks={section(entry, 4)} />
    </>
  );
}

// AI Automation (owner, Dec 3, 2026) has no hero buttons, no "Services" introduction above its service rows and
// no "How we work" section. The other three category pages keep all of them.
export function Area({ entry }) {
  const area = entry.record;
  const hero = section(entry, 0);
  const book = block(hero, "a.btn");
  const process = section(entry, 2);
  const studio = block(section(entry, 3), "a.chip");
  const isAI = area.id === "ai";
  const [introPrefix, introSuffix] = isAI ? entry.computedText[0].split(entry.computedText[1]) : [];
  const lead = isAI ? <>{introPrefix}<Link href="/solutions">{entry.computedText[1]}</Link>{introSuffix}</> : entry.computedText[0];
  const steps = blocksByTag(process, "strong");
  const descriptions = blocksByTag(process, "span");
  const numbers = blocksByTag(process, "b");
  const services = servicesForArea(area.id);
  const isSafe = area.id === "safe";
  const secondary = entry.computedText[isAI ? 2 : 1];
  const categoryLabel = block(hero, "a");
  return (
    <>
      <ServiceFragments key={area.id} />
      <Section className={styles.areaHero}>
        <PageHero
          breadcrumbs={[categoryLabel, { text: area.name }]}
          title={area.name}
          description={area.line}
          visual={<ServiceHero id={area.id} />}
          actions={isSafe ? (
            <div className={styles.actions}>
              <Button href={safe.selfCheckHref} variant="secondary">{secondary}</Button>
            </div>
          ) : null}
        />
      </Section>
      <Section className={styles.areaServices} containerClassName={styles.areaServiceContainer}>
        {isAI ? null : <SectionHead eyebrow={categoryLabel.text} title={T.indexTitle} />}
        <div className={styles.serviceList}>
          <div className={styles.cardGrid}>
            {services.map((service) => <ServiceSection key={service.record.id} entry={service} category={area.name} level={isAI ? 2 : 3} />)}
          </div>
          {isAI ? (
            <CategoryBanner id={T.packagedAutomation.id} label={T.packagedAutomation.title}
              title={T.packagedAutomation.heading} summary={T.packagedAutomation.summary}>
              <Button href={T.packagedAutomation.href} variant="secondary" arrow>{T.packagedAutomation.action}</Button>
            </CategoryBanner>
          ) : isSafe ? (
            <CategoryBanner title={safe.bannerTitle}>
              <Button href={safe.selfCheckHref} variant="secondary">{secondary}</Button>
            </CategoryBanner>
          ) : (
            <CategoryBanner title={T.bookingBannerTitle}>
              <ServiceBooking href={book.href} about={area.name} path={T.bookPath} variant="secondary">{book.text}</ServiceBooking>
            </CategoryBanner>
          )}
        </div>
      </Section>
      {isAI ? null : (
        <Section className={styles.following}>
          <SectionHead eyebrow={block(process, "span.eyebrow").text} title={block(process, "h2.big").text} />
          <Frame as="ol" className={styles.timeline}>
            {steps.map(({ text }, i) => (
              <Card as="li" key={text} className={styles.step}>
                <b className={styles.stepNumber}>{numbers[i].text}</b>
                <h3>{text}</h3>
                <p className={styles.muted}>{descriptions[i].text.slice(text.length).trim()}</p>
              </Card>
            ))}
          </Frame>
        </Section>
      )}
      <Section className={styles.following}>
        <ServiceCta blocks={section(entry, 4)} />
      </Section>
      <Section className={styles.following} containerClassName={styles.otherServices}>
        <Category dot={false}>{T.otherServices}</Category>
        <nav aria-label={T.otherServices}>
          <Frame className={styles.otherCards} data-carousel>
            {areasInOrder.filter(({ href }) => href !== entry.href).map(({ href, record }) => (
              <Card key={href} href={href} className={styles.otherCard}>
                <span className={styles.otherCount}>{fill(T.serviceCount, { count: servicesForArea(record.id).length })}</span>
                <h3>{record.name}</h3>
                <span className={styles.otherAction}>{fill(T.explore, record)} <Arrow /></span>
              </Card>
            ))}
          </Frame>
        </nav>
        <Link href={studio.href} className={styles.studioLink} {...externalProps(studio.href)}><ArrowLabel>{studio.text}</ArrowLabel></Link>
      </Section>
    </>
  );
}

function CategoryBanner({ id, label, title, summary, children }) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <Card
      as="section"
      id={id}
      aria-labelledby={headingId}
      tabIndex={id ? -1 : undefined}
      data-service-section={id ? "" : undefined}
      className={styles.categoryBanner}
      padding="lg"
    >
      <div>
        {label ? <span className={styles.bannerLabel}>{label}</span> : null}
        <h3 id={headingId}>{title}</h3>
        {summary ? <p>{summary}</p> : null}
      </div>
      {children}
    </Card>
  );
}

// `level` keeps the heading outline: 3 under the "Services" introduction, 2 where the page has none.
// Compact card (owner's reference, Dec 10, 2026): category, title, the short line and the deliverables as tags,
// then a divider with "View service" and the booking button. No illustration or icon; the longer description
// stays on the service's own page.
function ServiceSection({ entry, category, level }) {
  const Title = `h${level}`;
  const service = entry.record;
  const hero = section(entry, 0);
  const book = block(hero, "a.btn");
  const isReview = service.id === "safe-review";
  const headingId = `${service.id}-heading`;
  const page = hasServicePage(service.id) ? serviceDetailHref(service) : null;
  return (
    <section id={service.id} aria-labelledby={headingId} tabIndex={-1} data-service-section="" className={styles.serviceCard}>
      <p className={styles.cardMeta}>{category}</p>
      <Title id={headingId} className={styles.cardTitle}>
        {page ? <Link href={page} className={styles.serviceTitleLink}>{service.title}</Link> : service.title}
      </Title>
      <p className={styles.cardSummary}>{service.summary}</p>
      <ul className={styles.cardTags} role="list" aria-label={T.deliverables}>
        {service.deliverables.map((text) => <li key={text}>{text}</li>)}
      </ul>
      <div className={styles.cardFoot}>
        {page ? <Link href={page} className={styles.cardLink}><ArrowLabel direction="right">{serviceDetailText.viewService}</ArrowLabel></Link> : <span />}
        {isReview ? (
          <ServiceBooking href={book.href} about={service.title} path={safe.initialPath} className={styles.cardButton}>{entry.computedText[3]}</ServiceBooking>
        ) : (
          <ServiceBooking href={book.href} about={service.title} path={T.bookPath} className={styles.cardButton}>{book.text}</ServiceBooking>
        )}
      </div>
    </section>
  );
}
