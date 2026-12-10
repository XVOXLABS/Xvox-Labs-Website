import PageHero from "@/components/sections/shared/PageHero/PageHero";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import ServiceCta from "@/components/sections/shared/ServiceCta/ServiceCta";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import {
  safeReview as safe, serviceAreaById, serviceLinks, serviceDetailHref, serviceDetailText as D, servicesForArea, servicesText as T,
} from "@/data/servicesPages";
import { VOX_HREF } from "@/lib/actions";
import { block, blocksByTag, fill } from "@/lib/content";
import ServiceArt from "../ServiceArt";
import ServiceBooking from "../ServiceBooking";
import ServiceHeroVisual from "./ServiceHeroVisual";
import { helpPicture } from "./helpPictures";
import Image from "next/image";
import Link from "next/link";
import { agentPopup } from "@/data/agents";
import cat from "../services.module.css";
import styles from "./serviceDetail.module.css";

const section = (entry, index) => entry.sections.find((part) => part.index === index).blocks;
const pad = (n) => String(n).padStart(2, "0");
const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";

// One page per service (SERVICE-PAGES-1, owner's brief, Dec 10, 2026). Every word comes from the service, its
// category or the existing page records; the "How we help you" rows are drafts marked in data/services.js.
export default function ServiceDetail({ entry, area }) {
  const service = entry.record;
  const category = area.record;
  const hero = section(entry, 0);
  const book = block(hero, "a.btn");
  const process = section(area.record.id === "ai" ? serviceAreaById.get(D.processFallback) : area, 2);
  const steps = blocksByTag(process, "strong");
  const stepText = blocksByTag(process, "span");
  const others = servicesForArea(category.id).filter(({ record }) => record.id !== service.id);
  const url = `${siteUrl}${serviceDetailHref(service)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: category.name,
      url,
      provider: { "@type": "Organization", name: "Xvox Labs", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: block(hero, "a").text, href: "/services" },
        { name: category.name, href: area.href },
        { name: service.title, href: serviceDetailHref(service) },
      ].map(({ name, href }, i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${href}` })),
    },
  ];
  const isReview = service.id === "safe-review";
  const links = serviceLinks(service.id);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the shared centred hero with the solution detail frame (owner, Dec 10, 2026) */}
      <Section>
        <PageHero
          breadcrumbs={[
            { href: "/services", text: block(hero, "a").text },
            { href: area.href, text: category.name },
            { text: service.title },
          ]}
          title={service.title}
          description={service.summary}
          actions={isReview ? (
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
          visual={<ServiceHeroVisual service={service} label={T.deliverables} tone={category.color} />}
        />
      </Section>

      <Section id="what-we-do">
        <SectionHead title={D.sections[0].label} lead={service.description} />
      </Section>

      {/* How we do it: the category's steps, in the same cards as the category pages */}
      <Section id="how-we-do-it" className={styles.following}>
        <SectionHead title={D.sections[1].label} />
        <Frame as="ol" className={cat.timeline}>
          {steps.map(({ text }, i) => (
            <Card as="li" key={text} className={cat.step}>
              <b className={cat.stepNumber}>{pad(i + 1)}</b>
              <h3>{text}</h3>
              <p className={cat.muted}>{stepText[i].text.slice(text.length).trim()}</p>
            </Card>
          ))}
        </Frame>
      </Section>

      {service.help?.length ? (
        <Section id="how-we-help-you" className={styles.following}>
          <SectionHead title={D.sections[2].label} />
          <ol className={styles.helpSteps} role="list">
            {service.help.map(({ title, text }, i) => {
              const picture = helpPicture(service.id, i);
              return (
                <li key={title} className={styles.helpStep}>
                  <div className={styles.helpVisual} aria-hidden="true">
                    {picture
                      ? <Image src={picture} alt="" width={1024} height={1024} sizes="(min-width: 810px) 420px, 80vw" className={styles.helpImage} />
                      : <ServiceArt serviceId={service.id} detail={i} className={styles.helpArt} />}
                  </div>
                  <div className={styles.helpCopy}>
                    <span className={styles.helpNumber} aria-hidden="true">{i + 1}</span>
                    <h3>{title}</h3>
                    <p className={cat.muted}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>
      ) : null}

      {/* Related: the other services in the category, as linked cards */}
      <Section className={styles.following}>
        <SectionHead title={fill(D.moreIn, category)}
          action={others.length > 3 ? <Button href={area.href} variant="secondary" arrow>{D.seeAll}</Button> : null} />
        <Frame className={cat.otherCards} data-carousel>
          {others.slice(0, 3).map(({ record }) => (
            <Card as="article" key={record.id} className={styles.linkedCard}>
              <h3>{record.title}</h3>
              <p className={cat.muted}>{record.summary}</p>
              <Button href={serviceDetailHref(record)} variant="secondary" className={styles.cardButton}>{D.viewService}</Button>
            </Card>
          ))}
        </Frame>
        {links.length ? (
          <>
            <h3 className={styles.relatedLabel}>{D.related}</h3>
            <Frame className={cat.otherCards} data-carousel>
              {links.map(({ href, title, text, agent }) => agent ? (
                <Card as="article" key={href} className={styles.agentCard}>
                  <span className={styles.agentTag} style={{ "--agent": agent.color }}>{agent.role}</span>
                  <h3><Link href={href} className={styles.agentName}>{agent.name}</Link></h3>
                  <p className={cat.muted}>{agent.line}</p>
                  <div className={styles.agentActions}>
                    <ServiceBooking href="/book" variant="primary"
                      about={fill(agentPopup.hireAbout, { name: agent.name, role: agent.role })} path={agentPopup.hirePath}>
                      {fill(agentPopup.hire, { name: agent.name }).replace(" ↗", "")}
                    </ServiceBooking>
                    <Button href={href} variant="secondary">{D.viewProfile}</Button>
                  </div>
                  <Image src={`/images/agents/${agent.id}.webp`} alt="" width={620} height={602} sizes="150px"
                    className={styles.agentImage} aria-hidden="true" />
                </Card>
              ) : (
                <Card key={href} href={href} className={styles.linkedCard}>
                  <h3>{title}</h3>
                  {text ? <p className={cat.muted}>{text}</p> : null}
                  <span className={cat.otherAction}><Arrow /></span>
                </Card>
              ))}
            </Frame>
          </>
        ) : null}
      </Section>

      <Section className={styles.following}>
        <ServiceCta blocks={section(area, 4)} />
      </Section>
    </>
  );
}
