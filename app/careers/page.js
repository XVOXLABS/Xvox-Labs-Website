import Appear from "@/components/motion/Appear/Appear";
import SectionHead from "@/components/sections/shared/SectionHead/SectionHead";
import Card from "@/components/ui/Card/Card";
import Category from "@/components/ui/Category/Category";
import Frame from "@/components/ui/Frame/Frame";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { careersText as T, hiringSteps, roles } from "@/data/careers";
import ApplyProvider from "./ApplyProvider";
import { ApplyButton, ScrollButton } from "./CareersButtons";
import styles from "./careers.module.css";

export const metadata = { title: "Careers" };

export default function Page() {
  return (
    <ApplyProvider>
      <Section>
        <SectionHeader level={1} size="wide" reveal={false} eyebrow={<Category>{T.eyebrow}</Category>} title={T.title} lead={T.lead}
          action={<div className={styles.heroActions}><ScrollButton to="open-roles">{T.seeRoles}</ScrollButton><ScrollButton to="apply" variant="secondary">{T.howToApply}</ScrollButton></div>} />
      </Section>

      <Section className={`${styles.following} ${styles.anchor}`} id="open-roles" tabIndex={-1}>
        <SectionHead eyebrow={T.rolesEyebrow} title={T.rolesTitle} />
        <Frame className={styles.roles} data-carousel>
          {roles.map((role, i) => (
            <Appear key={role.id} delay={i * 60}>
              <Card as="article" padding="lg" className={styles.role} aria-labelledby={`role-${role.id}`}>
                <div className={styles.roleBody}>
                  <span className={styles.tag}>{role.department}</span>
                  <h3 id={`role-${role.id}`} className={styles.roleTitle}>{role.title}</h3>
                  <p className={styles.roleText}>{role.description}</p>
                  <p className={styles.skills}><b>{T.skills}:</b> {role.skills}</p>
                </div>
                <ApplyButton role={role} className={styles.roleApply}>{T.apply}</ApplyButton>
              </Card>
            </Appear>
          ))}
        </Frame>
      </Section>

      <Section className={styles.following}>
        <SectionHead eyebrow={T.hireEyebrow} title={T.hireTitle} />
        <Frame className={styles.steps}>
          {hiringSteps.map(({ title, text }, i) => (
            <Appear key={title} delay={i * 70} className={styles.stepCell}>
              <Card as="article" className={styles.step}>
                <p className={styles.stepNumber} aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepText}>{text}</p>
              </Card>
            </Appear>
          ))}
        </Frame>
      </Section>

      <Section className={`${styles.following} ${styles.anchor}`} id="apply" tabIndex={-1}>
        <SectionHead eyebrow={T.applyEyebrow} title={T.applyTitle} lead={T.applyLead}
          action={<ApplyButton>{T.applyButton}</ApplyButton>} />
      </Section>
    </ApplyProvider>
  );
}
