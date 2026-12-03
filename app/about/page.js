import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import { about } from "@/data/about";
import AboutHero from "./AboutHero";
import TeamBanner from "./TeamBanner";
import TeamShowcase from "./TeamShowcase";
import styles from "./about.module.css";

export const metadata = { title: "About" };

function Purpose() {
  const { statements } = about.purpose;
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
      </Frame>
    </Section>
  );
}

function Team() {
  return (
    <Section className={styles.following}>
      <TeamShowcase team={about.team} />
    </Section>
  );
}

export default function Page() {
  return (
    <div className={styles.page}>
      <AboutHero />
      <Purpose />
      <Team />
      <TeamBanner />
    </div>
  );
}
