import Image from "next/image";
import { Check, MousePointer2, ShieldCheck, Sparkles, UserRound, Workflow } from "lucide-react";
import { agents } from "@/data/agents";
import { toolLogoFor } from "@/data/heroVisuals";
import { orchestrationText as T } from "@/data/orchestration";
import styles from "./HeroVisual.module.css";

// The picture under a page hero, drawn in code from that page's own content (owner, Dec 8, 2026). It repeats
// nothing new and is hidden from screen readers, because the same information is written on the page.
// spec: { type, title, trigger, steps: [{ text, agent }], points: [text], outcome, tools: [name],
//         image, images: [{ src, label }] }

function Avatar({ id, size = 36 }) {
  // Vox is the planning assistant and is not one of the agent records
  const agent = id === "vox" ? { image: "/images/agents/vox.webp" } : agents.find((a) => a.id === id);
  return (
    <span className={styles.avatar} style={{ "--size": `${size}px`, "--tone": agent?.color }}>
      {agent ? <Image src={agent.image} alt="" width={size} height={size} unoptimized /> : id === "you" ? <UserRound size={size * 0.5} /> : <Sparkles size={size * 0.5} />}
    </span>
  );
}

function Tool({ name }) {
  const logo = toolLogoFor(name);
  return (
    <span className={styles.tool}>
      {logo ? <Image src={`/brand/tools/${logo}.svg`} alt="" width={14} height={14} unoptimized /> : <i />}
      {name}
    </span>
  );
}

function Tools({ list = [] }) {
  return list.length ? <span className={styles.tools}>{list.map((name) => <Tool key={name} name={name} />)}</span> : null;
}

function Lines({ widths = [90, 70] }) {
  return widths.map((w, i) => <i key={i} className={styles.line} style={{ width: `${w}%` }} />);
}

function Tick() {
  return <span className={styles.tick}><Check size={12} strokeWidth={3} /></span>;
}

function Bar({ title }) {
  return (
    <span className={styles.bar}>
      <i /><i /><i />
      {title ? <b>{title}</b> : null}
    </span>
  );
}

// Connected workflow: where it starts, each step, where it ends.
function Flow({ labels, action, trigger, steps, outcome, tools }) {
  return (
    <div className={styles.flow}>
      <div className={styles.node}>
        <small>{labels[0]}</small>
        <p>{trigger}</p>
        <Tools list={tools.slice(0, 2)} />
      </div>
      {steps.slice(0, 3).map((step) => (
        <div key={step.text} className={styles.node}>
          <Avatar id={step.agent} size={44} />
          <p>{step.text}</p>
          <Lines widths={[84, 56]} />
        </div>
      ))}
      <div className={`${styles.node} ${styles.nodeEnd}`}>
        <small>{labels[1]}</small>
        <p>{outcome}</p>
        {action ? <span className={styles.button}>{action}</span> : <Lines />}
      </div>
    </div>
  );
}

// App window with a floating phone asking for approval.
function Window({ action, title, trigger, steps, points, outcome, tools }) {
  return (
    <div className={styles.windowWrap}>
      <div className={`${styles.panel} ${styles.window}`}>
        <Bar title={title} />
        <div className={styles.windowBody}>
          <ul className={styles.side}>
            {steps.slice(0, 4).map((step) => <li key={step.text}><Avatar id={step.agent} size={26} /><span>{step.text}</span></li>)}
          </ul>
          <div className={styles.sheet}>
            <Tools list={tools.slice(0, 4)} />
            {points.slice(0, 3).map((point) => (
              <span key={point} className={styles.row}><Tick /><span>{point}<Lines widths={[62]} /></span></span>
            ))}
            <svg className={styles.chart} viewBox="0 0 400 90" preserveAspectRatio="none">
              <path d="M0 74 C50 70 70 40 118 48 S190 78 238 50 S320 14 400 20" />
            </svg>
          </div>
        </div>
      </div>
      <div className={`${styles.panel} ${styles.phone}`}>
        <small>{trigger}</small>
        <p>{outcome}</p>
        <Lines widths={[92, 76, 84]} />
        {action ? <span className={styles.button}>{action}</span> : null}
      </div>
    </div>
  );
}

// Three layered cards.
function Fan({ labels, trigger, steps, points, outcome, tools }) {
  return (
    <div className={styles.fan}>
      <div className={`${styles.panel} ${styles.fanCard}`}>
        <small>{labels[0]}</small>
        <p>{trigger}</p>
        <Tools list={tools.slice(0, 3)} />
        <Lines widths={[94, 82, 66, 74]} />
      </div>
      <div className={`${styles.panel} ${styles.fanCard} ${styles.fanMain}`}>
        {steps.slice(0, 3).map((step) => (
          <span key={step.text} className={styles.row}><Avatar id={step.agent} size={32} /><span>{step.text}</span></span>
        ))}
        <Lines widths={[88, 64]} />
      </div>
      <div className={`${styles.panel} ${styles.fanCard}`}>
        <small>{labels[1]}</small>
        <p>{outcome}</p>
        {points.slice(0, 2).map((point) => <span key={point} className={styles.row}><Tick /><span>{point}</span></span>)}
      </div>
    </div>
  );
}

// A conversation on a phone with the points beside it.
function Chat({ action, trigger, steps, points, outcome }) {
  return (
    <div className={styles.chat}>
      <ul className={styles.floats}>
        {points.slice(0, 2).map((point) => <li key={point} className={styles.float}><Tick />{point}</li>)}
      </ul>
      <div className={`${styles.panel} ${styles.handset}`}>
        <span className={styles.notch} />
        <p className={styles.bubble}>{trigger}</p>
        {steps.slice(0, 2).map((step) => (
          <span key={step.text} className={styles.reply}><p className={`${styles.bubble} ${styles.mine}`}>{step.text}</p><Avatar id={step.agent} size={28} /></span>
        ))}
        <p className={styles.bubble}>{outcome}</p>
        {action ? <span className={styles.button}>{action}</span> : null}
      </div>
      <ul className={styles.floats}>
        {points.slice(2, 4).map((point) => <li key={point} className={styles.float}><Tick />{point}</li>)}
        {steps.slice(2, 3).map((step) => <li key={step.text} className={styles.float}><Avatar id={step.agent} size={28} />{step.text}</li>)}
      </ul>
    </div>
  );
}

// Three columns of cards: start, in progress, done.
function Board({ labels, title, trigger, steps, points, outcome }) {
  return (
    <div className={`${styles.panel} ${styles.board}`}>
      <Bar title={title} />
      <div className={styles.columns}>
        <div className={styles.column}>
          <small>{labels[0]}</small>
          <span className={styles.ticket}>{trigger}<Lines /></span>
          <span className={`${styles.ticket} ${styles.ghost}`}><Lines widths={[80, 52]} /></span>
        </div>
        <div className={styles.column}>
          <small>{steps.slice(0, 3).map((s) => agents.find((a) => a.id === s.agent)?.name).filter(Boolean).join(" · ") || title}</small>
          {steps.slice(0, 3).map((step) => (
            <span key={step.text} className={styles.ticket}><Avatar id={step.agent} size={28} />{step.text}</span>
          ))}
        </div>
        <div className={styles.column}>
          <small>{labels[1]}</small>
          <span className={`${styles.ticket} ${styles.done}`}><Tick />{outcome}</span>
          {points.slice(0, 2).map((point) => <span key={point} className={styles.ticket}><Tick />{point}</span>)}
        </div>
      </div>
    </div>
  );
}

// A review sheet with a shield.
function Checks({ title, trigger, steps, points, outcome }) {
  return (
    <div className={styles.checks}>
      <div className={`${styles.panel} ${styles.badge}`}>
        <ShieldCheck size={56} strokeWidth={1.5} />
        <p>{trigger}</p>
      </div>
      <div className={`${styles.panel} ${styles.report}`}>
        <Bar title={title} />
        {points.slice(0, 5).map((point) => <span key={point} className={styles.row}><Tick /><span>{point}</span></span>)}
      </div>
      <div className={`${styles.panel} ${styles.verdict}`}>
        <Avatar id={steps[0]?.agent ?? "sage"} size={48} />
        <p>{outcome}</p>
        <Lines widths={[90, 62]} />
      </div>
    </div>
  );
}

// A hub: one centre with connected pieces on both sides.
function Orbit({ center, steps, points, outcome, tools }) {
  const nodes = [
    ...steps.map((s) => ({ key: s.text, text: s.text, agent: s.agent })),
    ...points.map((p) => ({ key: p, text: p })),
  ].slice(0, 6);
  const half = Math.ceil(nodes.length / 2);
  const side = (list, className) => (
    <ul className={`${styles.spokes} ${className}`}>
      {list.map((n) => <li key={n.key} className={styles.float}>{n.agent ? <Avatar id={n.agent} size={28} /> : <Tick />}{n.text}</li>)}
    </ul>
  );
  return (
    <div className={styles.orbit}>
      {side(nodes.slice(0, half), styles.leftSide)}
      <div className={styles.core}>
        <span className={styles.ring}>{center ? <Avatar id={center} size={64} /> : <Workflow size={44} strokeWidth={1.5} />}</span>
        {outcome ? <p>{outcome}</p> : null}
        <Tools list={tools.slice(0, 4)} />
      </div>
      {side(nodes.slice(half), styles.rightSide)}
    </div>
  );
}

// Creative tiles: each carries one piece of the page's content above an abstract layout.
function Gallery({ steps, points, outcome }) {
  const tiles = [...steps.map((s) => s.text), ...points, outcome].filter(Boolean).slice(0, 5);
  return (
    <div className={styles.gallery}>
      {tiles.map((text, i) => (
        <div key={text} className={styles.art} data-art={i}>
          <span className={styles.shapes}><i /><i /><i /></span>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

// A real website picture in a browser and a phone.
function Shot({ title, image, children }) {
  return (
    <div className={styles.shot}>
      <div className={`${styles.panel} ${styles.browser}`}>
        <Bar title={title} />
        <div className={styles.screen}>
          {image ? <Image src={image} alt="" fill sizes="(max-width: 809px) 100vw, 860px" loading="eager" /> : children}
        </div>
      </div>
      {image ? (
        <div className={`${styles.panel} ${styles.mobile}`}>
          <Image src={image} alt="" fill sizes="220px" />
        </div>
      ) : null}
    </div>
  );
}

// Overlapping picture cards with their names.
function Tiles({ images }) {
  return (
    <div className={styles.tiles}>
      {images.map(({ src, label }) => (
        <figure key={src} className={`${styles.panel} ${styles.photo}`}>
          <span><Image src={src} alt="" fill unoptimized /></span>
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// A creative studio: a design canvas in the middle, with design, automation, brand and safety around it.
// points: the four area names, in that order of use (design, automation, brand, safety).
function Studio({ points }) {
  const [design, automation, brand, safety] = points;
  return (
    <div className={styles.studio}>
      <div className={`${styles.panel} ${styles.canvas}`}>
        <Bar />
        <div className={styles.board2}>
          <span className={styles.layers}><Lines widths={[80, 55, 70, 40, 62]} /></span>
          <span className={styles.art2}>
            <i className={styles.disc} />
            <i className={styles.block} />
            <span className={styles.select}><i /><i /><i /><i /></span>
            <MousePointer2 className={styles.pointer} size={26} fill="currentColor" />
          </span>
        </div>
      </div>
      <div className={`${styles.panel} ${styles.pin} ${styles.pinDesign}`}>
        <small>{design}</small>
        <b>Aa</b>
        <span className={styles.swatches}><i /><i /><i /><i /></span>
      </div>
      <div className={`${styles.panel} ${styles.pin} ${styles.pinFlow}`}>
        <small>{automation}</small>
        <svg viewBox="0 0 160 76">
          <path d="M22 38 C60 38 60 14 98 14 M22 38 C60 38 60 62 98 62 M98 14 C122 14 122 38 140 38 M98 62 C122 62 122 38 140 38" />
          <circle cx="22" cy="38" r="11" />
          <circle cx="98" cy="14" r="9" />
          <circle cx="98" cy="62" r="9" />
          <circle cx="140" cy="38" r="11" />
        </svg>
      </div>
      <div className={`${styles.panel} ${styles.pin} ${styles.pinBrand}`}>
        <span className={styles.marks}><i /><i /><i /></span>
        <small>{brand}</small>
      </div>
      <div className={`${styles.panel} ${styles.pin} ${styles.pinSafe}`}>
        <ShieldCheck size={30} strokeWidth={1.6} />
        <small>{safety}</small>
      </div>
    </div>
  );
}

const types = { studio: Studio, flow: Flow, window: Window, fan: Fan, chat: Chat, board: Board, checks: Checks, orbit: Orbit, gallery: Gallery, shot: Shot, tiles: Tiles };

export default function HeroVisual({ spec, tone, children }) {
  const Type = types[spec.type] ?? Flow;
  return (
    <div className={styles.stage} aria-hidden="true" data-visual={spec.type} style={tone ? { "--tone-page": tone } : undefined}>
      <Type labels={[T.labels.trigger, T.labels.outcome]} action={T.actions.approve} steps={[]} points={[]} tools={[]} {...spec}>{children}</Type>
    </div>
  );
}
