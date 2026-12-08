"use client";

import Image from "next/image";
import Card from "@/components/ui/Card/Card";
import IconButton from "@/components/ui/IconButton/IconButton";
import { openVox } from "@/lib/actions";
import styles from "./ProblemTiles.module.css";
import { Arrow } from "@/components/ui/Arrow/Arrow";

// "Not sure yet": the prototype tile is a button that opens Vox (data-ask).
export default function NotSureTile({ label, heading, sizes }) {
  return (
    <Card as="button" type="button" className={`${styles.tile} ${styles.button}`} onClick={openVox}>
      <span className={styles.media}>
        <Image src="/images/home-solutions/not-sure.webp" alt="" fill sizes={sizes} className={styles.img} />
        <IconButton tone="light" className={styles.arrow}>
          <Arrow />
        </IconButton>
      </span>
      <span className={styles.title}>{label}</span>
      <span className={styles.text}>{heading}</span>
    </Card>
  );
}
