import { getFooter } from "@/lib/navigation";
import Logo from "@/components/layout/Logo/Logo";
import Button from "@/components/ui/Button/Button";
import FooterLink from "./FooterLink";
import SocialLinks from "./SocialLinks";
import SubscribeForm from "./SubscribeForm";
import styles from "./Footer.module.css";

// Footer (prototype drawFoot): one white card with the brand, intro and action beside the four link
// columns, a row with the email form and social profiles, the large centred "xvox labs" wordmark, and the
// fine print. The brand is the supplied logo file (owner, Dec 3, 2026); the wordmark is a soft grey.
export default function Footer() {
  const { intro, actions, columns, copyright } = getFooter();

  return (
    <footer className={styles.footer}>
      <div className={styles.card}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo image className={styles.logo} />
            {intro ? <p className={styles.intro}>{intro}</p> : null}
            <div className={styles.actions}>
              {actions.map((a) => (
                <Button key={a.label} href={a.href} arrow={a.arrow} className={styles.action}>
                  {a.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Its own row under the columns on desktop; directly below the plan button when they stack */}
          <div className={styles.signup}>
            <SubscribeForm />
            <SocialLinks />
          </div>

          {/* The columns are grid items of the same grid as the brand block */}
          <nav className={styles.columns} aria-label="Footer">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className={styles.label}>{col.heading}</p>
                <ul role="list">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <FooterLink link={link} className={styles.link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.wordmark} aria-hidden="true">
          xvox labs
        </div>

        <div className={styles.fine}>
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
