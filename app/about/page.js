import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import Tabs from "@/components/ui/Tabs/Tabs";
import { about } from "@/data/about";
import { companyPages, sectionBlocks } from "@/data/companyPages";
import { block, blocksByTag } from "@/lib/content";
import RuleCards from "../company/RuleCards";
import AboutHero from "./AboutHero";
import ServiceJourney from "./ServiceJourney";
import TeamBanner from "./TeamBanner";
import TeamCarousel from "./TeamCarousel";
import styles from "./about.module.css";

export const metadata = { title: "About" };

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
          sizes="(min-width: 1024px) 176px, 227px"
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
        <TeamCarousel label={label} gridClassName={styles.teamGrid}>
          {visibleProfiles.map(({ profile, tint }) => <Profile key={profile.name} profile={profile} tint={tint} />)}
        </TeamCarousel>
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
  const { links } = about;
  const rules = sectionBlocks(companyPages.about, 2);
  const ruleDescriptions = blocksByTag(rules, "p");
  return (
    <div className={styles.page}>
      <AboutHero />
      <Purpose />
      <ServiceJourney />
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
      <TeamBanner />
    </div>
  );
}
