"use client";

import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { serviceScenes } from "./ServiceScenes";
import styles from "./serviceArt.module.css";

export default function ServiceArt({ serviceId, className }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.2 });
  const reducedMotion = useReducedMotion();
  const Scene = serviceScenes[serviceId];

  return (
    <div ref={ref} className={`${styles.frame} ${className}`} data-service-art={serviceId}
      data-motion={reducedMotion ? undefined : inView ? "run" : "pause"} aria-hidden="true">
      <svg className={styles.canvas} viewBox="0 0 360 248" focusable="false">
        <Scene />
      </svg>
    </div>
  );
}
