import Image from "next/image";
import { Check } from "lucide-react";
import { agents } from "@/data/agents";
import { toolLogoFor } from "@/data/heroVisuals";
import styles from "./kit.module.css";

// Small pieces shared by the Solutions hero pictures. They hold no wording of their own.
export function Avatar({ id, size = 32 }) {
  const agent = id === "vox" ? { image: "/images/agents/vox.webp" } : agents.find((a) => a.id === id);
  if (!agent) return null;
  return (
    <span className={styles.avatar} style={{ "--size": `${size}px`, "--tone": agent.color }}>
      <Image src={agent.image} alt="" width={size} height={size} unoptimized />
    </span>
  );
}

export function Logo({ file, size = 16 }) {
  return <Image src={`/brand/tools/${file}.svg`} alt="" width={size} height={size} unoptimized />;
}

export function Tool({ name }) {
  const file = toolLogoFor(name);
  return (
    <span className={styles.tool}>
      {file ? <Logo file={file} size={13} /> : null}
      {name}
    </span>
  );
}

export function Lines({ w = [90, 70] }) {
  return (
    <span className={styles.lines}>
      {w.map((width, i) => <i key={i} style={{ width: `${width}%` }} />)}
    </span>
  );
}

export function Tick() {
  return <span className={styles.tick}><Check size={11} strokeWidth={3} /></span>;
}

export function Dots({ title }) {
  return (
    <span className={styles.bar}>
      <i /><i /><i />
      {title ? <b>{title}</b> : null}
    </span>
  );
}
