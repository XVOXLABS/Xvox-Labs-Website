"use client";

import Image from "next/image";
import { about } from "@/data/about";
import { agents, vox } from "@/data/agents";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { agentImageSize } from "@/lib/agentImages";
import styles from "./aboutHero.module.css";

// End points of the five lines, in the 500 x 130 drawing: the centre of each fifth.
const ENDS = [50, 150, 250, 350, 450];

// Hero illustration: Vox connected to the five core agents. The lines flow only while the panel is on
// screen; with reduced motion everything is still.
export default function TeamMap() {
  const [ref, inView] = useInView({ once: false, threshold: 0.2 });
  const [seenRef, seen] = useInView({ threshold: 0.2 });
  const reduced = useReducedMotion();
  const { note, team } = about.hero;
  const members = team.map((id) => agents.find((agent) => agent.id === id));

  return (
    <div
      ref={ref}
      className={styles.map}
      data-state={reduced ? "static" : seen ? "in" : "out"}
      data-playing={!reduced && inView ? "true" : "false"}
    >
      <div ref={seenRef} className={styles.stage}>
        <p className={styles.note}>{note}</p>
        <div className={styles.vox}>
          <Image src={vox.image} alt="Vox" width={72} height={72} unoptimized />
        </div>
        <svg className={styles.lines} viewBox="0 0 500 130" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {ENDS.map((x) => (
            <path key={x} d={`M250 0 C250 74 ${x} 40 ${x} 130`} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ul className={styles.members} role="list">
          {members.map((agent, i) => {
            const [w, h] = agentImageSize[agent.id].still;
            return (
              <li key={agent.id} style={{ "--i": i }}>
                <span className={styles.figure}>
                  <Image src={agent.image} alt="" width={w} height={h} sizes="(min-width: 810px) 90px, 18vw" />
                </span>
                <span className={styles.name}>{agent.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
