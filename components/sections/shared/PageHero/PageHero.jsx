import Link from "next/link";
import RevealWords from "@/components/sections/shared/RevealWords/RevealWords";
import HeroMotion from "./HeroMotion";
import styles from "./PageHero.module.css";

// Centred page hero for the Solutions and Services pages (owner, Dec 8, 2026): breadcrumb, label, heading,
// one short description, the page's own actions, then a visual drawn from the page's content.
export default function PageHero({ breadcrumbs, eyebrow, title, description, actions, visual }) {
  const size = title.length > 70 ? styles.long : title.length > 38 ? styles.medium : "";
  return (
    <div className={styles.hero}>
      {breadcrumbs ? (
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <ol>
            {breadcrumbs.map(({ href, text }, i) => (
              <li key={text}>
                {href ? <Link href={href}>{text}</Link> : <span aria-current={i === breadcrumbs.length - 1 ? "page" : undefined}>{text}</span>}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <header className={styles.head} data-page-head="">
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h1 className={`${styles.title} ${size}`.trim()}>
          <RevealWords text={title} />
        </h1>
        {description ? <p className={styles.description}>{description}</p> : null}
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </header>
      {visual ? <HeroMotion>{visual}</HeroMotion> : null}
    </div>
  );
}
