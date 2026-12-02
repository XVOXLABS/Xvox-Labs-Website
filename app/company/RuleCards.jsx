import Image from "next/image";
import { Check, File, FileText, KeyRound, Target, Workflow, Wrench } from "lucide-react";
import Appear from "@/components/motion/Appear/Appear";
import Frame from "@/components/ui/Frame/Frame";
import { aboutRules as copy } from "@/data/aboutRules";
import { logo } from "@/lib/brand";
import styles from "./ruleCards.module.css";

const STEP_ICONS = [Target, Workflow, Wrench];
const SIDE_ICONS = { Files: File, Docs: FileText, Workflows: Workflow, Access: KeyRound };
const cx = (...names) => names.filter(Boolean).map((name) => styles[name] ?? name).join(" ");

// Each illustration is decorative and plays a short looping sequence once its card is on screen (the CSS
// holds the timing; with reduced motion nothing moves). The paragraph under it carries the meaning.
function Problem() {
  const { steps, pill } = copy.problem;
  const node = (i) => {
    const Icon = STEP_ICONS[i];
    const { label, sub } = steps[i];
    return (
      <div className={cx("step", "node", `n${i + 1}`, i === 2 && "last")} style={{ "--i": i }}>
        <span className={styles.icon}><Icon size={14} strokeWidth={1.8} /></span>
        <span><b>{label}</b><small>{sub}</small></span>
      </div>
    );
  };
  return (
    <div className={styles.problem}>
      <div className={styles.flow}>
        {node(0)}<i className={cx("wire", "w1")} />{node(1)}<i className={cx("wire", "w2")} />{node(2)}
      </div>
      <span className={cx("step", "dark", "pill")} style={{ "--i": 3 }}>{pill}</span>
    </div>
  );
}

function Approval() {
  const a = copy.approval;
  return (
    <div className={cx("step", "approval")} style={{ "--i": 0 }}>
      <div className={styles.who}>
        <span className={styles.avatar}>{a.initial}</span>
        <span><b>{a.title}</b><small>{a.sub}</small></span>
      </div>
      <div className={styles.status}>
        <span>{a.checkpoint}</span>
        <span className={styles.needs}>
          <span className={styles.dot}><Check size={7} strokeWidth={3} /></span>
          <span className={styles.state}><span className={styles.sNeeds}>{a.status}</span><span className={styles.sDone}>{a.done}</span></span>
        </span>
      </div>
      <div className={styles.buttons}><span className={styles.secondary}>{a.review}</span><span className={styles.primary}>{a.approve}</span></div>
    </div>
  );
}

function Plain() {
  const { question, rows } = copy.plain;
  return (
    <div className={styles.plain}>
      <span className={cx("step", "question")} style={{ "--i": 0 }}>{question}</span>
      {rows.map(({ task, kind, ai }, i) => (
        <div key={task} className={cx("step", "row", `r${i + 1}`)} style={{ "--i": i + 1 }}>
          <span>{task}</span><span className={cx("kind", ai && "ai")}>{kind}</span>
        </div>
      ))}
    </div>
  );
}

function Own() {
  const { left, right } = copy.own;
  const item = (name, i, side) => {
    const Icon = SIDE_ICONS[name];
    return <div key={name} className={cx("step", "node", `${side}Item`)} style={{ "--i": i }}><span className={styles.icon}><Icon size={14} strokeWidth={1.8} /></span><span><b>{name}</b></span></div>;
  };
  return (
    <div className={styles.own}>
      <div className={styles.side}>{left.map((n, i) => item(n, i, "left"))}</div>
      <div className={cx("link", "linkLeft")}>
        <i className={cx("ln", "h", "top", "lStubA")} /><i className={cx("ln", "h", "bot", "lStubB")} />
        <i className={cx("ln", "v", "lVertA")} /><i className={cx("ln", "h", "mid", "lHubA")} />
      </div>
      <span className={cx("step", "hub")} style={{ "--i": 2 }}><Image src={logo.src} alt="" width={logo.width} height={logo.height} unoptimized /></span>
      <div className={cx("link", "linkRight")}>
        <i className={cx("ln", "h", "mid", "rHubA")} /><i className={cx("ln", "v", "rVertA")} />
        <i className={cx("ln", "h", "top", "rStubA")} /><i className={cx("ln", "h", "bot", "rStubB")} />
      </div>
      <div className={styles.side}>{right.map((n, i) => item(n, i + 3, "right"))}</div>
    </div>
  );
}

const ART = [Problem, Approval, Plain, Own];

// "Four rules we keep." as a grey frame with four cards in an uneven two-column grid.
export default function RuleCards({ rules }) {
  return (
    <Frame className={styles.bento}>
      {rules.map(({ title, text }, i) => {
        const Art = ART[i];
        return (
          <Appear key={title} delay={i * 80} className={`${styles.cell} ${styles[`c${i}`]}`}>
            <article className={styles.card}>
              <h3 className={styles.title}><span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, "0")} · </span>{title}</h3>
              <p className={styles.text}>{text}</p>
              <div className={styles.art} aria-hidden="true"><Art /></div>
              <p className={styles.note}>{copy.notes[i]}</p>
            </article>
          </Appear>
        );
      })}
    </Frame>
  );
}
