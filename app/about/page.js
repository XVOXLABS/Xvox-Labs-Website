import Image from "next/image";
import Link from "next/link";
import { Bot, CodeXml, LayoutTemplate, Megaphone, Video } from "lucide-react";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import Button from "@/components/ui/Button/Button";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Tabs from "@/components/ui/Tabs/Tabs";
import { about } from "@/data/about";
import { companyPages, sectionBlocks } from "@/data/companyPages";
import { VOX_HREF } from "@/lib/actions";
import { block, blocksByTag } from "@/lib/content";
import RuleCards from "../company/RuleCards";
import styles from "./about.module.css";

export const metadata = { title: "About" };

const icons = {
  automation: Bot,
  software: CodeXml,
  design: LayoutTemplate,
  brand: Megaphone,
  video: Video,
};

function Purpose() {
  const { statements, valuesTitle, values } = about.purpose;
  return (
    <Section className={styles.following}>
      <Frame>
        <div className={styles.purposeStatements}>
          {statements.map(({ title, description }) => (
            <div key={title} className={styles.purposeStatement}>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className={styles.purposeValues}>
          <div className={styles.valuesHeading}>
            <h2 id="about-values">{valuesTitle}</h2>
          </div>
          <ol className={styles.valuesList} role="list" aria-labelledby="about-values">
            {values.map(({ title, description }) => (
              <li key={title} className={styles.value} tabIndex={0}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Frame>
    </Section>
  );
}

function Services() {
  const { label, title, linkLabel, cards, all } = about.services;
  return (
    <Section className={styles.following}>
      <SectionHead eyebrow={label} title={title} />
      <Frame className={styles.servicesGrid}>
        {cards.map(({ icon, title, description, href }) => {
          const Icon = icons[icon];
          return (
            <article key={title} className={styles.service}>
              <span className={styles.serviceIcon}><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href} className={styles.serviceLink} aria-label={`${linkLabel} about ${title}`}>
                <span>{linkLabel}</span><Arrow />
              </Link>
            </article>
          );
        })}
        <Link href={all.href} className={`${styles.service} ${styles.allServices}`}>
          <h3>{all.title}</h3>
          <div className={styles.linkRow}><p>{all.description}</p><span className={styles.cardArrow}><Arrow /></span></div>
        </Link>
      </Frame>
    </Section>
  );
}

const portraitTints = ["var(--tint-p2)", "var(--tint-p3)", "var(--tint-p1)", "var(--tint-p4)", "var(--portrait-yellow)"];

function Profile({ profile, tint }) {
  return (
    <article className={styles.profile}>
      <div className={styles.portraitFrame} style={{ "--portrait-tint": tint }}>
        <Image
          className={styles.portrait}
          src={profile.image}
          alt=""
          width={400}
          height={500}
          sizes="(min-width: 810px) 176px, (min-width: 390px) 36vw, 176px"
        />
      </div>
      <p>{profile.role}</p>
      <h3>{profile.name}</h3>
      <small>{about.team.portraitLabel}</small>
    </article>
  );
}

function Team() {
  const { label, title, notice, filterLabel, filters, founder, members } = about.team;
  const profiles = [founder, ...members].map((profile, index) => ({
    profile,
    tint: portraitTints[index % portraitTints.length],
  }));
  const items = filters.map(({ id, label }) => {
    const visibleProfiles = profiles.filter(({ profile }) => id === "all" || profile === founder || profile.category === id);
    return {
      id,
      label,
      content: (
        <div className={styles.teamGrid}>
          {visibleProfiles.map(({ profile, tint }) => <Profile key={profile.name} profile={profile} tint={tint} />)}
        </div>
      ),
    };
  });
  return (
    <Section className={styles.following}>
      <div className={styles.teamSurface}>
        <SectionHead eyebrow={label} title={title} lead={notice} layout="center" />
        <Tabs items={items} label={filterLabel} className={styles.teamTabs} />
      </div>
    </Section>
  );
}

export default function Page() {
  const { hero, closing, links } = about;
  const rules = sectionBlocks(companyPages.about, 2);
  const ruleDescriptions = blocksByTag(rules, "p");
  return (
    <div className={styles.page}>
      <Section>
        <SectionHeader
          level={1}
          eyebrow={<Category dot={false}>{hero.label}</Category>}
          title={hero.title}
          lead={hero.description}
          action={<div className={styles.actions}>
            <Button href={hero.book.href} className={styles.primaryAction} arrow>{hero.book.label}</Button>
            <Button href={hero.how.href} variant="secondary" arrow>{hero.how.label}</Button>
          </div>}
        />
      </Section>
      <Purpose />
      <Services />
      <Team />
      <Section className={styles.following}>
        <SectionHead eyebrow={block(rules, "span.eyebrow").text} title={block(rules, "h2.big").text} />
        <RuleCards rules={blocksByTag(rules, "h4").map(({ text }, i) => ({ title: text, text: ruleDescriptions[i].text }))} />
      </Section>
      <Section className={styles.linkSection}>
        <Frame className={styles.navigationGrid}>
          {links.map(({ title, description, href }) => (
            <Link key={href} href={href} className={`${styles.linkRow} ${styles.navigationCard}`}>
              <div><h2>{title}</h2><p>{description}</p></div>
              <span className={styles.cardArrow}><Arrow /></span>
            </Link>
          ))}
        </Frame>
      </Section>
      <Section className={styles.following}>
        <Frame>
          <SectionHeader
            className={styles.closing}
            layout="side"
            size="h2"
            title={closing.title}
            lead={closing.description}
            action={<div className={styles.actions}>
              <Button href={VOX_HREF} className={styles.primaryAction} arrow>{closing.plan}</Button>
              <Button href={hero.book.href} variant="secondary">{hero.book.label}</Button>
            </div>}
          />
        </Frame>
      </Section>
    </div>
  );
}
