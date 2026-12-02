import Link from "next/link";
import { Check, Workflow } from "lucide-react";
import ItemCard from "@/components/sections/shared/ItemCard/ItemCard";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import ServiceCta from "@/components/sections/shared/ServiceCta/ServiceCta";
import Accordion from "@/components/ui/Accordion/Accordion";
import Button from "@/components/ui/Button/Button";
import Collapsible from "@/components/ui/Collapsible/Collapsible";
import Card from "@/components/ui/Card/Card";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Price from "@/components/ui/Price/Price";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { pricingDisplay } from "@/data/pricing";
import { itemTypes } from "@/data/marketplace";
import { enquiry } from "@/data/enquiry";
import { checks } from "@/data/safe-ai";
import { askVox } from "@/data/site";
import { areasInOrder, safeReview as safe, serviceRelated, servicesForArea, servicesText as T } from "@/data/servicesPages";
import { VOX_HREF } from "@/lib/actions";
import { block, blocksByTag, fill } from "@/lib/content";
import ServiceIndex from "./ServiceIndex";
import ServiceBooking from "./ServiceBooking";
import styles from "./services.module.css";
import EnquiryButton from "@/components/ui/EnquiryButton/EnquiryButton";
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
        <Frame className={styles.areas}>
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
        <Card href={block(studio, "a.studio").href} className={styles.studio}>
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
  const services = servicesForArea(area.id).map((entry, index) => ({
    entry,
    id: entry.record.id,
    href: entry.href,
    title: entry.title,
    number: String(index + 1).padStart(2, "0"),
  }));
  const total = String(services.length).padStart(2, "0");
  const navEntries = services.map(({ id, href, title, number }) => ({ id, href, title, number }));
  const isSafe = area.id === "safe";
  const secondary = entry.computedText[isAI ? 2 : 1];
  const categoryLabel = block(hero, "a");
  return (
    <>
      <Section className={styles.areaHero} containerClassName={styles.heroColumns}>
        <div className={styles.heroCopy}>
          <Breadcrumbs items={[categoryLabel, { text: area.name }]} />
          <SectionHeader level={1} title={area.name} lead={<>{area.line} {lead}</>}
            action={(
              <div className={styles.actions}>
                <ServiceBooking href={book.href} about={area.name} path={T.bookPath}>{book.text}</ServiceBooking>
                <Button href={isSafe ? safe.selfCheckHref : VOX_HREF} variant="secondary">{secondary}</Button>
                {isSafe ? <Button href={VOX_HREF} variant="secondary" className={styles.mobileVox} arrow>{askVox.label}</Button> : null}
              </div>
            )} />
        </div>
        <ServiceIndex entries={navEntries} label={fill(T.serviceIndex, area)} heading={T.onThisPage}
          count={fill(T.serviceCount, { count: services.length })} />
      </Section>
      <Section className={styles.areaServices} containerClassName={styles.areaServiceContainer}>
        <SectionHead eyebrow={categoryLabel.text} title={T.indexTitle} lead={isAI ? T.automationIntro : undefined} />
        <div className={styles.serviceList}>
          {services.map(({ id, entry, number }) => <ServiceSection key={id} entry={entry} number={number} total={total} />)}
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
      <Section className={styles.following}>
        <ServiceCta blocks={section(entry, 4)} />
      </Section>
      <Section className={styles.following} containerClassName={styles.otherServices}>
        <Category dot={false}>{T.otherServices}</Category>
        <nav aria-label={T.otherServices}>
          <Frame className={styles.otherCards}>
            {areasInOrder.filter(({ href }) => href !== entry.href).map(({ href, record }) => (
              <Card key={href} href={href} className={styles.otherCard}>
                <span className={styles.otherCount}>{fill(T.serviceCount, { count: servicesForArea(record.id).length })}</span>
                <h3>{record.name}</h3>
                <span className={styles.otherAction}>{fill(T.explore, record)} <Arrow /></span>
              </Card>
            ))}
          </Frame>
        </nav>
        <Link href={studio.href} className={styles.studioLink}><ArrowLabel>{studio.text}</ArrowLabel></Link>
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

function ResourceCard({ href, title, description, type, item }) {
  return (
    <Card as="article" className={styles.resource}>
      <Link href={href} className={styles.resourceLink}>
        <span className={styles.resourceTile} style={{ backgroundColor: `var(--tint-${type?.tint ?? "p2"})` }}>
          <span className={styles.resourceType}>{type?.name ?? T.relatedSolutionLabel}</span>
          <span className={styles.resourceGlyph} aria-hidden="true">{type?.glyph ?? <Workflow size={28} />}</span>
        </span>
        <h5>{title}</h5>
        <p className={styles.muted}>{description}</p>
      </Link>
      {item ? (
        <ServiceBooking href={enquiry.href} about={item.name} path={type.name} variant="small" className={styles.resourceEnquiry}>{enquiry.label}</ServiceBooking>
      ) : null}
    </Card>
  );
}

function RelatedResources({ solutions, items }) {
  const samples = items.filter(({ priceStatus }) => priceStatus === "placeholder");
  return (
    <Collapsible className={styles.resources} headingClassName={styles.panelLabel} bodyClassName={styles.resourcesBody} title={T.relatedMaterials}>
      <div className={styles.resourcesHead}>
        <Link href={T.seeAll.href} className={styles.seeAll}><ArrowLabel direction="right">{T.seeAll.label}</ArrowLabel></Link>
      </div>
      <div className={styles.resourceGrid} data-count={solutions.length + items.length}>
        {solutions.map((solution) => (
          <ResourceCard key={solution.slug} href={solution.href} title={solution.title} description={solution.description} />
        ))}
        {items.map((item) => PURCHASE_ENABLED ? <ItemCard key={item.id} item={item} compact /> : (
          <ResourceCard key={item.id} href={`/marketplace/${item.id}`} title={item.name} description={item.description} type={itemTypes[item.type]} item={item} />
        ))}
      </div>
      {PURCHASE_ENABLED && samples.length ? (
        <details className={styles.note}>
          <summary>{T.sampleCatalogue}</summary>
          <ul>{samples.map(({ id, name, price, unit }) =>
            <li key={id}><Link href={`/marketplace/${id}`}>{name}</Link> · ${price.toLocaleString("en-US")}{unit === "/month" ? " / month" : ""}</li>)}</ul>
        </details>
      ) : null}
    </Collapsible>
  );
}

function ServiceSection({ entry, number, total }) {
  const service = entry.record;
  const hero = section(entry, 0);
  const book = block(hero, "a.btn");
  const [, , price] = entry.computedText;
  const isReview = service.id === "safe-review";
  const related = serviceRelated(entry);
  const headingId = `${service.id}-heading`;
  return (
    <Frame as="section" id={service.id} aria-labelledby={headingId} tabIndex={-1} data-service-section="" className={styles.service}>
      <div className={styles.serviceBody}>
        <Card padding="lg" className={styles.serviceCopy}>
          <span className={styles.serviceBadge} aria-hidden="true">{number} / {total}</span>
          <h3 id={headingId}>{service.title}</h3>
          <p className={styles.serviceSummary}>{service.summary}</p>
          <p className={styles.muted}>{service.description}</p>
          <div className={styles.actions}>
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
        </Card>
        <Card padding="lg" className={styles.deliverables}>
          <h4 className={styles.panelLabel}>{T.deliverables}</h4>
          <ul className={styles.activities} role="list">
            {service.deliverables.map((text) => <li key={text}><Check size={16} aria-hidden="true" focusable="false" />{text}</li>)}
          </ul>
        </Card>
      </div>
      {isReview ? <SafeReviewDetails entry={entry} /> : null}
      {!isReview && PURCHASE_ENABLED ? (
        <div className={styles.note}>
          <h4>{price}</h4><Price showCta={false} status="to-set" />
          <DraftPrice note={T.priceNote} />
        </div>
      ) : null}
      {!isReview && (related.solutions.length || related.items.length) ? <RelatedResources {...related} /> : null}
    </Frame>
  );
}

function DetailHeading({ eyebrow, ...props }) {
  return <SectionHeader level={4} size="h2" reveal eyebrow={<Category dot={false}>{eyebrow}</Category>} {...props} />;
}

function SafeReviewDetails({ entry }) {
  const hero = section(entry, 0);
  const copy = (prefix) => entry.computedText.find((text) => text.startsWith(prefix));
  const verdict = copy("Verdict: ");
  const bookHref = block(hero, "a.btn").href;
  return (
    <details className={styles.note}>
      <summary>{T.reviewDetails}</summary>
      <div className={styles.detailGroup}>
        <div className={styles.builders}>
          <span className={styles.muted}>{copy("Built with")}</span>
          <ul className={styles.chips}>{safe.builders.map((builder) => <li key={builder}>{builder}</li>)}</ul>
        </div>
        <div className={styles.detailGroup}>
          <DetailHeading eyebrow={copy("Five checks")} title={copy("What we look")} />
          <Frame className={styles.five}>
            {checks.map(({ name, text }, i) => (
              <Card key={name} tint={`p${(i % 4) + 1}`} className={styles.stack}>
                <h5>{name}</h5><p>{text}</p>
              </Card>
            ))}
          </Frame>
        </div>
        <div className={styles.detailGroup}>
          <DetailHeading layout="center" eyebrow={copy("Packages")} title={copy("From a quick scan")} />
          <Frame className={styles.five}>
            {safe.packages.map((pack) => (
              <Card key={pack.name} tint={pack.highlight ? "p2" : undefined} className={styles.stack}>
                <h5>{pack.name}</h5>
                <p>{pack.text}</p>
                <Price showCta={false} status={pack.price ? "published" : "to-set"} price={pack.price} />
                {pack.price ? <Button href={safe.selfCheckHref} full variant="secondary">{pack.cta}</Button> : PURCHASE_ENABLED ?
                  <ServiceBooking href={bookHref} about={safe.serviceName} path={pack.path} full variant={pack.highlight ? "primary" : "secondary"}>{pack.cta}</ServiceBooking>
                  : <EnquiryButton about={safe.serviceName} path={pack.path} full variant={pack.highlight ? "primary" : "secondary"} />}
                {pack.price ? null : <DraftPrice note={pack.draftUnit} />}
              </Card>
            ))}
          </Frame>
        </div>
        <div className={styles.detailGroup}>
          <DetailHeading eyebrow={copy("The report")} title={copy("What you get back")} />
          <Frame className={styles.two}>
            <Card className={styles.stack}>
              <Category>{copy("Sample report")}</Category>
              <h5>{verdict.slice(0, -safe.report.verdict.length)}<span className={styles.verdict}>{safe.report.verdict}</span></h5>
              <p className={styles.muted}>{copy("Customer support agent")}</p>
              <ul className={styles.scores}>
                {checks.map(({ name }, i) => (
                  <li key={name}>
                    <span>{name}</span>
                    <meter min="0" max="100" value={safe.report.scores[i]} aria-label={name} />
                    <b>{safe.report.scores[i]}</b>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className={styles.stack}>
              <h5>{copy("Top findings")}</h5>
              <ol className={styles.findings}>{safe.report.findings.map(({ severity, text }) => (
                <li key={text}><b className={styles.severity}>{severity}</b> {text}</li>
              ))}</ol>
              <p className={styles.muted}>{copy("Each finding comes")}</p>
            </Card>
          </Frame>
          <p className={styles.muted}>{copy("We call it a review")}</p>
        </div>
        <div className={styles.detailGroup}>
          <div className={styles.two}>
            <DetailHeading eyebrow={copy("FAQ")} title={copy("About the review.")} lead={copy("Still unsure?")}
              action={<Button href={VOX_HREF} variant="secondary">{block(hero, "button.btn").text}</Button>} />
            <Accordion items={safe.faq} numbered={false} defaultOpen={-1} className={styles.reviewFaq} />
          </div>
        </div>
      </div>
    </details>
  );
}
