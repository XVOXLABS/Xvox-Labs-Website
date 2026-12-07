import Link from "next/link";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import ServiceCta from "@/components/sections/shared/ServiceCta/ServiceCta";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Price from "@/components/ui/Price/Price";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { areaDetails, serviceDetails } from "@/data/serviceDetails";
import { pricingDisplay } from "@/data/pricing";
import { askVox } from "@/data/site";
import { areasInOrder, safeReview as safe, servicesForArea, servicesText as T } from "@/data/servicesPages";
import { VOX_HREF, externalProps } from "@/lib/actions";
import { block, blocksByTag, fill } from "@/lib/content";
import ServiceFragments from "./ServiceFragments";
import ServiceBooking from "./ServiceBooking";
import ServiceArt from "./ServiceArt";
import styles from "./services.module.css";
import { PURCHASE_ENABLED } from "@/lib/commerce";
import ArrowLabel, { Arrow } from "@/components/ui/Arrow/Arrow";

function section(entry, index) {
  return entry.sections.find((part) => part.index === index).blocks;
}

function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.crumbs}>
      <ol>
        {items.map(({ href, text }) => (
          <li key={text}>{href ? <Link href={href}>{text}</Link> : <span aria-current="page">{text}</span>}</li>
        ))}
      </ol>
    </nav>
  );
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
  const book = block(hero, "a.btn");
  const studio = section(entry, 2);
  const ready = section(entry, 3);
  const browse = block(ready, "a.btn");
  return (
    <>
      <Section>
        <header className={styles.hubHead} data-page-head="">
          <div className={styles.hubTitle}>
            <p className={styles.hubLabel}>{block(hero, "span.eyebrow").text}</p>
            <h1>{entry.title}</h1>
          </div>
          <div className={styles.hubIntro}>
            <p>{T.hubLead}</p>
            <div className={styles.actions}>
              <ServiceBooking href={book.href} about={block(hero, "span.eyebrow").text} path={T.bookPath}>{book.text}</ServiceBooking>
              <Button href={VOX_HREF} variant="secondary">{block(hero, "button.btn").text}</Button>
            </div>
          </div>
        </header>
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
        <div>
          <Breadcrumbs items={[categoryLabel, { text: area.name }]} />
          <SectionHeader level={1} title={area.name} lead={<>{area.line} {areaDetails[area.id]} {lead}</>}
            action={isAI ? null : (
              <div className={styles.actions}>
                <ServiceBooking href={book.href} about={area.name} path={T.bookPath}>{book.text}</ServiceBooking>
                <Button href={isSafe ? safe.selfCheckHref : VOX_HREF} variant="secondary">{secondary}</Button>
                {isSafe ? <Button href={VOX_HREF} variant="secondary" className={styles.mobileVox} arrow>{askVox.label}</Button> : null}
              </div>
            )} />
        </div>
      </Section>
      <Section className={styles.areaServices} containerClassName={styles.areaServiceContainer}>
        {isAI ? null : <SectionHead eyebrow={categoryLabel.text} title={T.indexTitle} />}
        <div className={styles.serviceList}>
          <div className={styles.capabilityRows}>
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

function DraftPrice({ note }) {
  if (!PURCHASE_ENABLED) return null;
  return (
    <p className={styles.note}>
      <span title={T.draftPriceTitle}>{pricingDisplay.prototypePriceToSetLabel}</span>{note ? ` ${note}` : null}
    </p>
  );
}

// `level` keeps the heading outline: 3 under the "Services" introduction, 2 where the page has none.
function ServiceSection({ entry, category, level }) {
  const Title = `h${level}`;
  const Label = `h${level + 1}`;
  const service = entry.record;
  const hero = section(entry, 0);
  const book = block(hero, "a.btn");
  const [, , price] = entry.computedText;
  const isReview = service.id === "safe-review";
  const headingId = `${service.id}-heading`;
  return (
    <section id={service.id} aria-labelledby={headingId} tabIndex={-1} data-service-section="" className={styles.service}>
      <div className={styles.serviceBody}>
        <div className={styles.serviceCopy}>
          <p className={styles.serviceCategory}>{category}</p>
          <Title id={headingId} className={styles.serviceTitle}>{service.title}</Title>
          <p className={styles.serviceSummary}>{service.summary}</p>
          <p className={styles.muted}>{service.description} {serviceDetails[service.id]}</p>
          <div className={styles.deliverables}>
            <Label className={styles.panelLabel}>{T.deliverables}</Label>
            <ul className={styles.activities} role="list">
              {service.deliverables.map((text) => <li key={text}>{text}</li>)}
            </ul>
          </div>
          <div className={`${styles.actions} ${styles.serviceActions}`}>
            {isReview ? (
              <>
                <Button href={safe.selfCheckHref}>{entry.computedText[2]}</Button>
                <ServiceBooking href={book.href} about={service.title} path={safe.initialPath} variant="secondary">{entry.computedText[3]}</ServiceBooking>
              </>
            ) : (
              <>
                <ServiceBooking href={book.href} about={service.title} path={T.bookPath}>{book.text}</ServiceBooking>
                <Button href={VOX_HREF} variant="secondary">{block(hero, "button.btn").text}</Button>
              </>
            )}
          </div>
        </div>
        <ServiceArt serviceId={service.id} className={styles.serviceArt} />
      </div>
      {!isReview && PURCHASE_ENABLED ? (
        <div className={styles.note}>
          <h4>{price}</h4><Price showCta={false} status="to-set" />
          <DraftPrice note={T.priceNote} />
        </div>
      ) : null}
    </section>
  );
}
