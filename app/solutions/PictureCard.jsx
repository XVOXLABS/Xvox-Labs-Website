import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import styles from "./pictureCard.module.css";

// The home page's solution card (owner, Dec 8, 2026): a picture with a round arrow, the name and one line.
export default function PictureCard({ href, image, title, text, style }) {
  return (
    <Link href={href} className={styles.card} style={style}>
      <span className={styles.media}>
        {image ? <Image src={image} alt="" fill sizes="(max-width: 560px) 85vw, (max-width: 900px) 50vw, 360px" /> : null}
        <span className={styles.arrow} aria-hidden="true"><Arrow /></span>
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </Link>
  );
}

export const solutionImage = (slug) => `/images/solutions/${slug}.webp`;
