import { CalendarDays, FileText, Mic, Phone, Play, Search, ShieldCheck, Workflow } from "lucide-react";
import { toolLogoFor } from "@/data/heroVisuals";
import { Avatar, Lines, Logo, Tick, Tool } from "./kit";
import s from "./screens.module.css";

// One screen per solution, shown inside the shared detail hero window. c: { title, trig, pain, steps, points,
// checks, tools, out }. Shapes stand in for content that does not exist; no names or figures are invented.

const Step = ({ step }) =>
  step ? <span className={s.row}>{step.agent ? <Avatar id={step.agent} size={28} /> : <Tick />}<span>{step.text}</span></span> : null;
const Point = ({ text }) => <span className={s.row}><Tick /><span>{text}</span></span>;
const Tools = ({ list }) => <span className={s.wrap}>{list.slice(0, 4).map((name) => <Tool key={name} name={name} />)}</span>;
const Art = ({ n = 0, className = "" }) => <span className={`${s.art} ${className}`} data-n={n % 4}><i /><i /></span>;

function Calendar({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools.slice(-2)} /></div>
      <div className={s.week}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={s.day} data-n={i}>
            <i className={s.pill} />
            <Art n={i} />
            <Lines w={[92, 64]} />
          </span>
        ))}
      </div>
      <div className={s.three}>{c.steps.slice(0, 3).map((step) => <span key={step.text} className={s.card}><Step step={step} /></span>)}</div>
    </div>
  );
}

function SearchResults({ c }) {
  return (
    <div className={s.pad}>
      <span className={s.search}><Search size={16} />{c.pain}<i /></span>
      <span className={`${s.card} ${s.hot}`}><Step step={c.steps[0]} /><Lines w={[96, 88, 61]} /></span>
      {c.points.slice(0, 2).map((point) => (
        <span key={point} className={s.card}><b>{point}</b><Lines w={[84, 52]} /></span>
      ))}
      <Tools list={c.tools} />
    </div>
  );
}

function Inbox({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <span className={`${s.card} ${s.hot}`}>{c.trig}<Lines w={[70]} /></span>
        {[76, 58, 66].map((w) => <span key={w} className={s.card}><Lines w={[w, 40]} /></span>)}
      </div>
      <div className={s.pad}>
        <Step step={c.steps[0]} />
        <span className={s.card}><Tools list={c.steps[0]?.tools ?? []} /><Lines w={[88, 62]} /></span>
        <span className={`${s.card} ${s.tinted}`}><Step step={c.steps[1]} /><Lines w={[94, 90, 78, 40]} /></span>
        <span className={s.dark}>{c.out}</span>
      </div>
    </div>
  );
}

function Prospects({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools} /></div>
      <div className={s.table}>
        {[62, 80, 54, 72].map((w, i) => (
          <span key={w} className={s.tr}>
            <i className={s.square} data-n={i % 4} />
            <Lines w={[w, w - 24]} />
            <span className={s.meter}><i style={{ width: `${92 - i * 16}%` }} /></span>
            {i < 3 ? <Tick /> : <i className={s.ring} />}
          </span>
        ))}
      </div>
      <div className={s.two}>{c.steps.map((step) => <span key={step.text} className={s.card}><Step step={step} /></span>)}</div>
    </div>
  );
}

function VideoEditor({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.editor}>
        <span className={s.preview}><Play size={30} fill="currentColor" /></span>
        {[0, 1, 2].map((i) => <span key={i} className={s.clip}><Art n={i} /><Lines w={[80]} /></span>)}
      </div>
      <span className={s.timeline}>
        {[14, 22, 9, 18, 12, 25].map((w, i) => <i key={w} style={{ flexGrow: w }} data-on={i % 2 ? "" : undefined} />)}
        <b />
      </span>
      <div className={s.two}>{c.steps.slice(0, 2).map((step) => <span key={step.text} className={s.card}><Step step={step} /></span>)}</div>
    </div>
  );
}

function Proposal({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <b>{c.trig}</b>
        {c.steps.map((step) => <span key={step.text} className={s.card}><Step step={step} /><Tools list={step.tools} /></span>)}
      </div>
      <div className={s.desk}>
        <span className={s.sheet}>
          <b>{c.title}</b>
          <Lines w={[96, 90, 94, 58]} />
          <span className={s.priceRows}><Lines w={[50]} /><Lines w={[50]} /><Lines w={[50]} /></span>
          <span className={s.sign}>
            <svg viewBox="0 0 120 30"><path d="M2 22 C14 4 20 2 22 14 S34 30 42 14 S52 6 58 18 S76 24 84 12 S104 8 118 16" /></svg>
            {c.out}
          </span>
        </span>
      </div>
    </div>
  );
}

function SharedBrief({ c }) {
  const team = ["scout", "quill", "beacon", "relay", "sage"];
  return (
    <div className={s.brief}>
      <svg viewBox="0 0 600 300" preserveAspectRatio="none"><path d="M300 150 L80 60 M300 150 L520 60 M300 150 L60 220 M300 150 L540 220 M300 150 L300 36" /></svg>
      {team.map((id, i) => <span key={id} className={s.seat} data-n={i}><Avatar id={id} size={52} /></span>)}
      <span className={`${s.card} ${s.hot} ${s.briefCard}`}><b>{c.points[0]}</b><Lines w={[92, 78, 60]} /><span className={s.muted}>{c.points[1]}</span></span>
    </div>
  );
}

function SupportChat({ c }) {
  return (
    <div className={s.split}>
      <div className={`${s.pad} ${s.thread}`}>
        <span className={s.bubble}>{c.trig}</span>
        {c.steps.map((step) => (
          <span key={step.text} className={s.reply}><span className={`${s.bubble} ${s.mine}`}>{step.text}</span><Avatar id={step.agent} size={28} /></span>
        ))}
        <span className={s.bubble}><Lines w={[100, 74]} /></span>
        <span className={s.dark}>{c.out}</span>
      </div>
      <div className={`${s.rail} ${s.right}`}>
        <b>{c.points[2]}</b>
        {[0, 1, 2, 3].map((i) => <span key={i} className={s.card}><span className={s.row}><i className={s.level} data-n={i} /><Lines w={[80, 50]} /></span></span>)}
      </div>
    </div>
  );
}

// Virtual try-on (owner's brief, Dec 10, 2026): the support-style thread beside a line-art preview of a person
// outline with the product placed on it, next to the product tile. Line art only: no photos or faces.
function TryOnFigure() {
  return (
    <svg className={s.tryOnFigure} viewBox="0 0 160 150" fill="none" focusable="false">
      <circle cx="80" cy="52" r="26" className={s.tryOnLine} />
      <path d="M68 78v8M92 78v8M30 150c2-34 22-56 50-60 28 4 48 26 50 60" className={s.tryOnLine} />
      <g className={s.tryOnAccent}>
        <circle cx="70" cy="50" r="8" />
        <circle cx="90" cy="50" r="8" />
        <path d="M78 50h4M62 48l-8-3M98 48l8-3" />
      </g>
    </svg>
  );
}

function TryOn({ c }) {
  const preview = c.steps[c.steps.length - 1]?.mem;
  return (
    <div className={s.split}>
      <div className={`${s.pad} ${s.thread}`}>
        <span className={s.bubble}>{c.trig}</span>
        {c.steps.map((step) => (
          <span key={step.text} className={s.reply}><span className={`${s.bubble} ${s.mine}`}>{step.text}</span><Avatar id={step.agent} size={28} /></span>
        ))}
        <span className={s.dark}>{c.out}</span>
      </div>
      <div className={`${s.rail} ${s.right}`}>
        <b>{preview}</b>
        <span className={`${s.card} ${s.tryOnStage}`}><TryOnFigure /></span>
        <span className={`${s.card} ${s.line}`}>
          <svg className={s.tryOnProduct} viewBox="0 0 40 24" fill="none" focusable="false">
            <g className={s.tryOnAccent}><circle cx="11" cy="12" r="7" /><circle cx="29" cy="12" r="7" /><path d="M18 12h4" /></g>
          </svg>
          <span>{c.steps[0]?.mem}</span>
        </span>
      </div>
    </div>
  );
}

function Onboarding({ c }) {
  const stages = [c.trig, ...c.steps.map((step) => step.text), c.out];
  return (
    <div className={s.pad}>
      <ol className={s.stepper}>
        {stages.map((text, i) => <li key={text} data-done={i < 2 ? "" : undefined}><i>{i < 2 ? <Tick /> : null}</i><span>{text}</span></li>)}
      </ol>
      <div className={s.two}>
        <span className={s.card}>{c.points.map((point) => <Point key={point} text={point} />)}</span>
        <span className={s.card}>
          {c.steps.map((step) => <Step key={step.text} step={step} />)}
          <Tools list={c.tools} />
        </span>
      </div>
    </div>
  );
}

function WeeklyUpdate({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools.slice(-2)} /></div>
      <span className={s.card}>
        <Step step={c.steps[0]} />
        <span className={s.gantt}>
          {[[0, 46], [18, 52], [42, 40], [64, 36]].map(([x, w]) => <i key={x} style={{ marginInlineStart: `${x}%`, width: `${w}%` }} />)}
        </span>
        <Lines w={[94, 86, 52]} />
      </span>
      <div className={s.two}>
        <span className={s.card}><Step step={c.steps[1]} /></span>
        <span className={`${s.card} ${s.hot}`}><Point text={c.points[2]} /></span>
      </div>
    </div>
  );
}

function Dashboard({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools.slice(0, 2)} /></div>
      <div className={s.charts}>
        <span className={s.card}>
          <span className={s.bars}>{[38, 52, 47, 66, 58, 79, 72, 90].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</span>
        </span>
        <span className={s.card}>
          <svg className={s.spark} viewBox="0 0 200 90" preserveAspectRatio="none"><path d="M0 70 C30 66 40 38 70 46 S110 70 140 40 S176 16 200 20" /></svg>
          <Lines w={[88, 60]} />
        </span>
      </div>
      <span className={`${s.card} ${s.hot}`}><Step step={c.steps[1]} /><Lines w={[96, 70]} /></span>
    </div>
  );
}

function Invoices({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools} /></div>
      <div className={s.table}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={s.tr}>
            <FileText size={18} />
            <Lines w={[70 - i * 6, 40]} />
            <span className={s.meter}><i style={{ width: `${40 + i * 18}%` }} /></span>
            <i className={s.level} data-n={i} />
          </span>
        ))}
      </div>
      <span className={s.track}>{c.points.map((point) => <span key={point}><i />{point}</span>)}</span>
    </div>
  );
}

function Queue({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <b>{c.trig}</b>
        <span className={s.card}>
          <CalendarDays size={18} />
          <span className={s.month}>{Array.from({ length: 21 }, (_, i) => <i key={i} data-on={i % 5 === 2 ? "" : undefined} />)}</span>
        </span>
        <Step step={c.steps[0]} />
      </div>
      <div className={s.pad}>
        {[78, 64, 86].map((w) => <span key={w} className={`${s.card} ${s.line}`}><i className={s.toggle} /><Lines w={[w, 46]} /><Tick /></span>)}
        <span className={`${s.card} ${s.hot}`}><Point text={c.points[2]} /></span>
        <span className={s.dark}>{c.out}</span>
      </div>
    </div>
  );
}

function Wiring({ c }) {
  return (
    <div className={s.wiring}>
      <svg viewBox="0 0 600 300" preserveAspectRatio="none">
        <path d="M90 60 C220 60 200 150 300 150 M90 150 H300 M90 240 C220 240 200 150 300 150 M510 60 C380 60 400 150 300 150 M510 150 H300 M510 240 C380 240 400 150 300 150" />
      </svg>
      {["zoho", "gmail", "google-sheets", "slack", "notion", "quickbooks"].map((file, i) => <span key={file} className={s.node} data-n={i}><Logo file={file} size={28} /></span>)}
      <span className={`${s.card} ${s.hot} ${s.center}`}><Workflow size={28} /><b>{c.out}</b><span className={s.muted}>{c.trig}</span></span>
    </div>
  );
}

const wave = [20, 38, 62, 44, 80, 56, 30, 72, 94, 60, 36, 68, 48, 24, 54, 82, 40, 22];
const Wave = () => <span className={s.wave}>{wave.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</span>;

function CallScreen({ c }) {
  return (
    <div className={s.split}>
      <div className={s.pad}>
        <span className={s.row}><span className={s.orbSmall}><Phone size={22} /></span><b>{c.trig}</b></span>
        <Wave />
        <Step step={c.steps[0]} />
        <span className={s.card}><Lines w={[92, 84, 58]} /></span>
      </div>
      <div className={`${s.rail} ${s.right}`}>{c.points.map((point) => <span key={point} className={s.card}><Point text={point} /></span>)}</div>
    </div>
  );
}

function Notes({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <b>{c.trig}</b>
        {[88, 64, 78, 52, 84].map((w, i) => <span key={w} className={s.row}><i className={s.square} data-n={i % 4} /><Lines w={[w, w - 30]} /></span>)}
      </div>
      <div className={s.pad}>
        <span className={`${s.card} ${s.hot}`}>
          <Step step={c.steps[0]} />
          {[90, 74, 82].map((w) => <span key={w} className={s.row}><i className={s.box} /><Lines w={[w]} /></span>)}
        </span>
        <span className={`${s.card} ${s.line}`}><CalendarDays size={18} /><Step step={c.steps[1]} /></span>
        <span className={s.dark}>{c.points[2]}</span>
      </div>
    </div>
  );
}

function Intake({ c }) {
  return (
    <div className={s.split}>
      <div className={s.pad}>
        <b>{c.trig}</b>
        {[40, 62, 34].map((w) => <span key={w} className={s.field}><Lines w={[w]} /></span>)}
        <span className={s.drop}><FileText size={18} /></span>
        <Step step={c.steps[0]} />
      </div>
      <div className={`${s.rail} ${s.right}`}>
        <Step step={c.steps[1]} />
        {[0, 1, 2].map((i) => <span key={i} className={`${s.card} ${i ? "" : s.hot}`}><span className={s.row}><i className={s.level} data-n={i} /><Lines w={[82, 56]} /></span></span>)}
        <span className={s.dark}>{c.out}</span>
      </div>
    </div>
  );
}

function Variants({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.head}><b>{c.trig}</b><Tools list={c.tools.slice(0, 2)} /></div>
      <div className={s.sizes}>
        {["master", "story", "square", "wide"].map((shape) => <span key={shape} data-shape={shape}><i /><b /><em /></span>)}
      </div>
      <div className={s.two}>{c.steps.slice(0, 2).map((step) => <span key={step.text} className={s.card}><Step step={step} /></span>)}</div>
    </div>
  );
}

function DesignCheck({ c }) {
  return (
    <div className={s.split}>
      <div className={s.canvas}>
        <span className={s.mock}><i /><Lines w={[70, 50]} /><span className={s.mockRow}><i /><i /></span><em /></span>
        {[0, 1, 2].map((i) => <span key={i} className={s.pin} data-n={i} />)}
      </div>
      <div className={`${s.rail} ${s.right}`}>
        <b>{c.trig}</b>
        <Step step={c.steps[0]} />
        {c.points.map((point) => <span key={point} className={s.card}><Point text={point} /></span>)}
      </div>
    </div>
  );
}

function Sitemap({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <span className={s.tree}>
          <i className={s.root} />
          <span><i /><i /><i /></span>
          <span><i /><i /><i /><i /></span>
        </span>
        <Point text={c.points[0]} />
        <Step step={c.steps[0]} />
      </div>
      <div className={s.pad}>
        <span className={s.siteNav}><i /><i /><i /><i /></span>
        <span className={s.siteHero}><Lines w={[64, 42]} /><i /></span>
        <div className={s.three}>{[0, 1, 2].map((i) => <span key={i} className={s.card}><Art n={i} /><Lines w={[88, 60]} /></span>)}</div>
        <Point text={c.points[1]} />
      </div>
    </div>
  );
}

function BrandBoard({ c }) {
  return (
    <div className={s.pad}>
      <div className={s.board}>
        <span className={s.swatches}><i /><i /><i /><i /><i /></span>
        <span className={s.card}><b className={s.type}>Aa</b><Lines w={[90, 64]} /></span>
        <span className={s.card}><span className={s.dark} /><span className={s.field}><Lines w={[48]} /></span><span className={s.row}><i className={s.toggle} /><i className={s.box} /></span></span>
        <Art n={1} className={s.tall} />
      </div>
      <div className={s.three}>{c.points.map((point) => <span key={point} className={s.card}><Point text={point} /></span>)}</div>
    </div>
  );
}

function SafetyCheck({ c }) {
  return (
    <div className={s.split}>
      <div className={`${s.rail} ${s.middle}`}>
        <ShieldCheck size={84} strokeWidth={1.2} className={s.accent} />
        <b>{c.trig}</b>
      </div>
      <div className={s.pad}>
        <Step step={c.steps[0]} />
        {c.checks.map((check) => <span key={check} className={`${s.card} ${s.line}`}><span className={s.grow}>{check}</span><Tick /></span>)}
        <span className={s.dark}>{c.points[2]}</span>
      </div>
    </div>
  );
}

function AgentReview({ c }) {
  return (
    <div className={s.split}>
      <div className={s.rail}>
        <Step step={c.steps[0]} />
        <span className={s.trace}>{[70, 52, 84, 60, 74].map((w, i) => <span key={w}><i data-warn={i === 2 ? "" : undefined} /><Lines w={[w]} /></span>)}</span>
      </div>
      <div className={s.pad}>
        <b>{c.points[1]}</b>
        {[92, 66, 40].map((w, i) => (
          <span key={w} className={`${s.card} ${s.line}`}><i className={s.level} data-n={i} /><span className={s.meter}><i style={{ width: `${w}%` }} /></span></span>
        ))}
        <span className={s.card}><Point text={c.points[0]} /></span>
        <span className={s.dark}>{c.points[2]}</span>
      </div>
    </div>
  );
}

// The four XVOX case studies

function LeadPipeline({ c }) {
  const sources = c.steps[0]?.group ?? [];
  return (
    <div className={s.pad}>
      <span className={s.wrap}>
        {sources.map((name) => (
          <span key={name} className={s.chip}>{toolLogoFor(name) ? <Logo file={toolLogoFor(name)} size={13} /> : null}{name}</span>
        ))}
      </span>
      <div className={s.columns}>
        {[c.steps[1], c.steps[2], c.steps[4], c.steps[6]].filter(Boolean).map((step, i) => (
          <span key={step.text} className={s.column}>
            <b>{step.text}</b>
            {Array.from({ length: 3 - (i % 2) }, (_, n) => <span key={n} className={s.card}><span className={s.row}><i className={s.square} data-n={(i + n) % 4} /><Lines w={[86, 54]} /></span></span>)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Publishing({ c }) {
  const steps = c.steps.map((step) => step.text);
  return (
    <div className={s.split}>
      <ol className={`${s.rail} ${s.run}`}>
        {steps.slice(0, 8).map((text, i) => <li key={text} data-done={i < 5 ? "" : undefined}><i />{text}</li>)}
      </ol>
      <div className={s.desk}>
        <span className={s.sheet}>
          <Art n={0} />
          <b>{steps[4]}</b>
          <Lines w={[96, 92, 84, 95, 60]} />
          <span className={s.dark}>{steps[9]}</span>
        </span>
      </div>
    </div>
  );
}

function Operations({ c }) {
  return (
    <div className={s.split}>
      <ul className={`${s.rail} ${s.menu}`}>
        {c.points.slice(0, 7).map((point, i) => <li key={point} data-on={i === 1 ? "" : undefined}><i className={s.square} data-n={i % 4} />{point}</li>)}
      </ul>
      <div className={s.pad}>
        <div className={s.three}>
          {[3, 2, 2].map((n, col) => (
            <span key={col} className={s.column}>
              <i className={s.pill} />
              {Array.from({ length: n }, (_, i) => <span key={i} className={s.card}><Lines w={[88, 56]} /><i className={s.level} data-n={(col + i) % 4} /></span>)}
            </span>
          ))}
        </div>
        <span className={`${s.card} ${s.line}`}><FileText size={18} /><span className={s.grow}>{c.points[3]}</span><Tick /></span>
      </div>
    </div>
  );
}

function VoiceCompanion({ c }) {
  return (
    <div className={s.split}>
      <div className={`${s.pad} ${s.middle}`}>
        <span className={s.voice}><Mic size={30} /></span>
        <Wave />
        <b>{c.points[0]}</b>
        <span className={s.muted}>{c.points[2]}</span>
      </div>
      <div className={`${s.rail} ${s.right}`}>
        <span className={`${s.card} ${s.tinted}`}><b>{c.points[1]}</b><Lines w={[96, 88, 92, 50]} /></span>
        <span className={s.card}><Point text={c.points[5]} /></span>
        <span className={s.card}><Point text={c.points[4]} /></span>
      </div>
    </div>
  );
}

function Plain({ c }) {
  return <div className={s.pad}><b>{c.trig}</b>{c.points.slice(0, 4).map((point) => <span key={point} className={s.card}><Point text={point} /></span>)}</div>;
}

export const screens = {
  "consistent-posting": Calendar,
  "found-online": SearchResults,
  "leads-go-cold": Inbox,
  prospecting: Prospects,
  "video-content": VideoEditor,
  proposals: Proposal,
  "marketing-team": SharedBrief,
  "slow-replies": SupportChat,
  "manual-onboarding": Onboarding,
  "virtual-try-on": TryOn,
  "client-updates": WeeklyUpdate,
  reporting: Dashboard,
  "invoice-chase": Invoices,
  "admin-overload": Queue,
  "tools-dont-talk": Wiring,
  "call-assistant": CallScreen,
  "meeting-notes": Notes,
  "design-intake": Intake,
  "asset-variants": Variants,
  "design-qa": DesignCheck,
  "confusing-site": Sitemap,
  "inconsistent-brand": BrandBoard,
  "is-it-safe": SafetyCheck,
  "review-my-agent": AgentReview,
  "lead-management-system": LeadPipeline,
  "ai-blog-automation-system": Publishing,
  "agency-operations-platform": Operations,
  "gita-voice-companion": VoiceCompanion,
  default: Plain,
};
