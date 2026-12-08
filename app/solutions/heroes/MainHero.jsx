import { BarChart3, FileText, Megaphone, MessagesSquare, MousePointer2, PenTool, Play, Search, Workflow } from "lucide-react";
import { departments } from "@/data/departments";
import { departmentSolutions, solutionOrchestration } from "@/data/solutionsPages";
import { toolRows } from "@/data/tools";
import { Avatar, Lines, Logo, Tick } from "./kit";
import styles from "./mainHero.module.css";

// Six different pictures, one for the Solutions hub and one for each department (owner, Dec 8, 2026). Every
// word comes from the department's own solutions; shapes stand in where there is nothing to quote.

const solution = (slug) => {
  const record = departmentSolutions.find((item) => item.slug === slug);
  const flow = solutionOrchestration(record);
  return { ...record, trig: flow.trig, out: flow.out, steps: flow.ag };
};

const icons = { growth: Megaphone, cx: MessagesSquare, bizops: BarChart3, admin: Workflow, designops: PenTool };

// Hub: the five departments set along one arc around the planning assistant
function Hub() {
  return (
    <div className={styles.hub}>
      <svg viewBox="0 0 1000 420" preserveAspectRatio="none">
        <path d="M40 420 C40 -80 960 -80 960 420" />
        <path className={styles.inner} d="M250 420 C250 120 750 120 750 420" />
      </svg>
      <ul>
        {departments.map(({ id, name }, i) => {
          const Icon = icons[id];
          return (
            <li key={id} data-n={i}>
              <span><Icon size={26} strokeWidth={1.7} /></span>
              {name}
            </li>
          );
        })}
      </ul>
      <span className={styles.core}><Avatar id="vox" size={150} /></span>
    </div>
  );
}

// Sales & Marketing: layered devices, from being found to sending the proposal
function Growth() {
  const search = solution("found-online");
  const posts = solution("consistent-posting");
  const video = solution("video-content");
  const lead = solution("leads-go-cold");
  const proposal = solution("proposals");
  return (
    <div className={styles.growth}>
      <div className={styles.laptop}>
        <div className={styles.screen}>
          <span className={styles.search}><Search size={15} />{search.title}</span>
          {search.with.slice(0, 2).map((point) => <span key={point} className={styles.result}><b>{point}</b><Lines w={[86, 58]} /></span>)}
        </div>
        <i />
      </div>
      <div className={styles.tablet}>
        <b>{posts.title}</b>
        <span className={styles.grid}>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} data-n={i % 4} />)}</span>
      </div>
      <div className={styles.mobile}>
        <span className={styles.reel}><Play size={26} fill="currentColor" /></span>
        <b>{video.out}</b>
      </div>
      <span className={styles.toast}><Avatar id="relay" size={34} />{lead.out}</span>
      <span className={styles.note}><FileText size={20} />{proposal.out}</span>
    </div>
  );
}

// Customer Experience: one conversation, with onboarding before it and weekly updates after it
function Cx() {
  const chat = solution("slow-replies");
  const onboarding = solution("manual-onboarding");
  const updates = solution("client-updates");
  return (
    <div className={styles.cx}>
      <span className={styles.ripple} />
      <div className={styles.aside}>
        <b>{onboarding.title}</b>
        <ol>
          {[onboarding.trig, ...onboarding.steps.map((s) => s.t), onboarding.out].map((text) => <li key={text}><Tick />{text}</li>)}
        </ol>
      </div>
      <div className={styles.phone}>
        <span className={styles.notch} />
        <span className={styles.bubble}>{chat.trig}</span>
        {chat.steps.map((step) => (
          <span key={step.t} className={styles.reply}><span className={styles.bubble}>{step.t}</span><Avatar id={step.id} size={28} /></span>
        ))}
        <span className={styles.bubble}>{chat.out}</span>
      </div>
      <div className={styles.aside}>
        <b>{updates.title}</b>
        {updates.with.map((point) => <span key={point} className={styles.balloon}>{point}</span>)}
      </div>
    </div>
  );
}

// Finance & Reporting: a rising chart across the page with the weekly report and the invoice standing in it
function Finance() {
  const report = solution("reporting");
  const invoice = solution("invoice-chase");
  const heights = [22, 30, 26, 38, 34, 46, 42, 54, 50, 62, 58, 70, 66, 78, 74, 90];
  return (
    <div className={styles.finance}>
      <span className={styles.bars}>{heights.map((h) => <i key={h} style={{ height: `${h}%` }} />)}</span>
      <div className={`${styles.paper} ${styles.report}`}>
        <b>{report.title}</b>
        <small>{report.trig}</small>
        <svg viewBox="0 0 200 70" preserveAspectRatio="none"><path d="M0 60 C30 56 44 30 72 38 S112 56 140 30 S178 8 200 12" /></svg>
        {report.with.map((point) => <span key={point}><Tick />{point}</span>)}
      </div>
      <div className={`${styles.paper} ${styles.invoice}`}>
        <b>{invoice.title}</b>
        <small>{invoice.trig}</small>
        <Lines w={[94, 78, 86]} />
        {invoice.with.map((point) => <span key={point}><Tick />{point}</span>)}
      </div>
    </div>
  );
}

// Operations & Admin: the team's tools wired into one place
function Operations() {
  const sync = solution("tools-dont-talk");
  const others = ["admin-overload", "call-assistant", "meeting-notes"].map(solution);
  const named = (names) => names.map((name) => toolRows.flat().find((tool) => tool.name === name)).filter(Boolean);
  const left = named(["Gmail", "Slack", "Notion", "Airtable"]);
  const right = named(["QuickBooks", "monday.com", "Zapier", "n8n"]);
  const column = (list, side) => (
    <ul className={`${styles.ports} ${side}`}>
      {list.map(({ name, logo }) => <li key={name}><Logo file={logo} size={26} />{name}</li>)}
    </ul>
  );
  return (
    <div className={styles.operations}>
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none">
        {[38, 113, 187, 262].map((y) => <path key={y} d={`M180 ${y} C340 ${y} 340 150 500 150 C660 150 660 ${y} 820 ${y}`} />)}
      </svg>
      {column(left, styles.west)}
      <div className={styles.switch}>
        <Workflow size={34} strokeWidth={1.6} />
        <b>{sync.out}</b>
      </div>
      {column(right, styles.east)}
      <ul className={styles.jobs}>{others.map((item) => <li key={item.slug}><Avatar id={item.agentIds[0]} size={28} />{item.title}</li>)}</ul>
    </div>
  );
}

// Design Operations: an artboard canvas, from the request to the checked handoff
function DesignOps() {
  const intake = solution("design-intake");
  const variants = solution("asset-variants");
  const qa = solution("design-qa");
  return (
    <div className={styles.design}>
      <div className={styles.ticket}>
        <b>{intake.title}</b>
        <span>{intake.out}</span>
        <Lines w={[92, 70, 84]} />
      </div>
      <figure className={styles.boards}>
        <figcaption>{variants.title}</figcaption>
        {["tall", "story", "square"].map((shape) => <span key={shape} data-shape={shape}><i /><b /></span>)}
        <MousePointer2 size={28} fill="currentColor" />
      </figure>
      <div className={styles.review}>
        <b>{qa.title}</b>
        {qa.with.map((point) => <span key={point}><Tick />{point}</span>)}
      </div>
    </div>
  );
}

const heroes = { hub: Hub, growth: Growth, cx: Cx, bizops: Finance, admin: Operations, designops: DesignOps };

export default function MainHero({ id }) {
  const Picture = heroes[id] ?? Hub;
  return (
    <div className={styles.stage} aria-hidden="true" data-visual={id}>
      <Picture />
    </div>
  );
}
