import { socialLinks } from "@/data/footer";
import styles from "./Footer.module.css";

// Brand marks drawn here: the installed icon library (lucide-react) has no brand icons.
const ICONS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.25" fill="currentColor" />
    </>
  ),
  youtube: (
    <path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.9 3.1-5.9 3.1Z" />
  ),
  linkedin: (
    <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
};

export default function SocialLinks() {
  return (
    <ul className={styles.social} role="list">
      {socialLinks.map(({ id, label, href }) => (
        <li key={id}>
          <a href={href} className={`${styles.socialLink} ${styles[id]}`} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">{ICONS[id]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
