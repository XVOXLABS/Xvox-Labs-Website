import { Check } from "lucide-react";
import BuyingLadder from "@/components/sections/shared/BuyingLadder/BuyingLadder";
import HeroVisual from "@/components/sections/shared/HeroVisual/HeroVisual";
import PageHero from "@/components/sections/shared/PageHero/PageHero";
import ItemCard from "@/components/sections/shared/ItemCard/ItemCard";
import ClosingCta from "@/components/sections/shared/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { caseStudies, caseStudyText as T } from "@/data/caseStudies";
import { websiteVisual } from "@/data/heroVisuals";
import { items } from "@/data/marketplace";
import { projects } from "@/data/projects";
import Timeline from "./Timeline";
import ProjectPreviews from "@/app/solutions/ProjectPreviews";
import { projectScenes } from "@/app/solutions/ProjectScenes";
import styles from "./caseStudy.module.css";

const host = (url) => new URL(url).host.replace(/^www\./, "");

// A case study page: the owner's template layout (hero with picture, facts, overview, objective band,
// highlights, final design, more case studies) in the site's own colours, type and components.
function Steps({ items }) {
  return (
    <ol className={styles.steps}>
      {items.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.stepNumber} aria-hidden="true">{i + 1}</span>
          <div>
            {step.label ? <p className={styles.stepLabel}>{step.label}</p> : null}
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function CaseStudy({ study }) {
  const d = study.details;
  const project = projects.find(({ id }) => id === study.id);
  const Scene = projectScenes[study.id];
  const related = (study.related ?? []).map((id) => items.find((item) => item.id === id)).filter(Boolean);
  const more = caseStudies.filter(({ id }) => id !== study.id).map(({ id }) => projects.find((p) => p.id === id));

  return (
    <>
      <Section>
        <PageHero
          breadcrumbs={[T.breadcrumbRoot, { text: T.breadcrumbList }, { text: study.name }]}
          eyebrow={study.industry}
          title={study.name}
          description={study.tagline}
          actions={
            <>
              <Button href={study.website}>{T.visit}</Button>
              <Button href="/book" variant="secondary">{T.contact}</Button>
            </>
          }
          visual={
            <HeroVisual spec={websiteVisual(study, project)}>
              {Scene ? <svg viewBox="0 0 400 220" focusable="false" preserveAspectRatio="xMidYMid slice"><Scene /></svg> : null}
            </HeroVisual>
          }
        />
        <Frame className={styles.factsFrame}>
          <dl className={styles.facts}>
            <div><dt>{T.facts.industry}</dt><dd>{study.industry}</dd></div>
            <div><dt>{T.facts.type}</dt><dd>{study.type}</dd></div>
            <div><dt>{T.facts.status}</dt><dd><span className={styles.status}>{study.status}</span></dd></div>
            <div><dt>{T.facts.website}</dt><dd><a href={study.website} target="_blank" rel="noopener noreferrer">{host(study.website)}</a></dd></div>
          </dl>
        </Frame>
      </Section>

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={study.name} title={T.overviewTitle} />
        <Frame className={styles.textFrame}>
          <div className={styles.textCard}>
            {study.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Frame>
      </Section>

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={T.challengeLabel} title={T.objectiveTitle} />
        <div className={styles.objective}>
          <p>{study.objective}</p>
        </div>
      </Section>

      {d ? (
        <>
          <Section className={styles.following}>
            <SectionHeader size="h2" eyebrow={T.planningLabel} title={T.planningTitle} />
            <Frame className={styles.cards3}>
              {d.planning.map((item) => (
                <div key={item.title} className={styles.infoCard}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </Frame>
          </Section>

          <Section className={styles.following}>
            <SectionHeader size="h2" eyebrow={T.structureLabel} title={T.structureTitle} />
            <Frame className={styles.cards3}>
              <div className={styles.infoCard}>
                <h3>{T.navTitle}</h3>
                <ul className={styles.chips}>{d.nav.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3>{T.footerTitle}</h3>
                <ul className={styles.chips}>{d.footerNav.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className={`${styles.infoCard} ${styles.wide}`}>
                <h3>{T.pageTitle}</h3>
                <ol className={styles.order}>{d.pageOrder.map((item) => <li key={item}>{item}</li>)}</ol>
              </div>
            </Frame>
          </Section>

          <Section className={styles.following}>
            <SectionHeader size="h2" eyebrow={T.flowLabel} title={T.flowTitle} />
            <Steps items={d.flow} />
          </Section>
        </>
      ) : null}

      {study.process?.length ? (
        <Section className={styles.following}>
          <SectionHeader size="h2" eyebrow={T.processLabel} title={T.processTitle} />
          <Timeline items={study.process} />
        </Section>
      ) : null}

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={study.name} title={T.highlightsTitle} />
        <Frame className={styles.highlights}>
          {study.highlights.map((item) => (
            <div key={item} className={styles.highlight}>
              <span className={styles.tick} aria-hidden="true"><Check size={14} strokeWidth={2.4} /></span>
              <p>{item}</p>
            </div>
          ))}
        </Frame>
      </Section>

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={study.name} title={T.finalTitle} />
        <div className={styles.final}>
          <p>{study.finalDesign}</p>
          <Button href={study.website} variant="secondary">{T.visit}</Button>
        </div>
      </Section>

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={T.buyEyebrow} title={T.buyTitle} />
        <BuyingLadder about={study.name} />
      </Section>

      {related.length ? (
        <Section className={styles.following}>
          <SectionHeader size="h2" eyebrow={T.relatedEyebrow} title={T.relatedTitle} />
          <Frame className={styles.items} data-carousel data-carousel-label={T.relatedTitle}>
            {related.map((item) => <ItemCard key={item.id} item={item} />)}
          </Frame>
        </Section>
      ) : null}

      <Section className={styles.following}>
        <SectionHeader size="h2" eyebrow={T.breadcrumbList} title={T.moreTitle} />
        <ProjectPreviews projects={more} threeAcross />
      </Section>

      <ClosingCta />
    </>
  );
}
