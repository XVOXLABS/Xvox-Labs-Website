"use client";

import useInView from "@/hooks/useInView";
import styles from "./HeroMotion.module.css";

// Holds a hero picture: it rises in, and its own animations pause while it is off screen.
export default function HeroMotion({ children }) {
  const [ref, inView] = useInView({ threshold: 0, once: false });
  return (
    <div ref={ref} className={styles.motion} data-paused={inView ? undefined : ""}>
      {children}
    </div>
  );
}
