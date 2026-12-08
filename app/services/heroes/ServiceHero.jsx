import { areasInOrder, servicesForArea } from "@/data/servicesPages";
import { toolRows } from "@/data/tools";
import BrandSpread from "./BrandSpread";
import styles from "./serviceHero.module.css";

// The Services hero pictures: one drawing per page, built from that page's own records.
// From 1000px the names sit beside the drawing; below that the drawing is cropped to its
// middle and the same names are listed under it (owner, Dec 8, 2026).

function Label({ text, side, y, from, i = 0 }) {
  const right = side === "right";
  const x = right ? 830 : 270;
  // The elbow never doubles back over the drawing
  const elbow = right ? Math.max(x - 40, from[0]) : Math.min(x + 40, from[0]);
  return (
    <g className={styles.label} style={{ "--i": i }}>
      <path className={styles.leader} d={`M${from[0]} ${from[1]}L${elbow} ${y}H${right ? x - 10 : x + 10}`} />
      <circle className={styles.pin} cx={from[0]} cy={from[1]} r="4" />
      <text x={x} y={y} textAnchor={right ? "start" : "end"} dominantBaseline="middle">{text}</text>
    </g>
  );
}

// ---- All Services: four layers of one product, pulled apart ----
const LAYERS = [
  // Interface
  <g key="design">
    <rect className={styles.soft} x="20" y="20" width="180" height="22" rx="6" />
    <rect className={styles.soft} x="20" y="54" width="100" height="96" rx="8" />
    <rect className={styles.line} x="132" y="58" width="68" height="9" rx="4" />
    <rect className={styles.line} x="132" y="76" width="52" height="9" rx="4" />
    <rect className={styles.accent} x="132" y="102" width="52" height="20" rx="6" />
    <rect className={styles.soft} x="20" y="164" width="54" height="36" rx="6" />
    <rect className={styles.soft} x="83" y="164" width="54" height="36" rx="6" />
    <rect className={styles.soft} x="146" y="164" width="54" height="36" rx="6" />
  </g>,
  // Workflow
  <g key="ai">
    <path className={styles.wire} d="M50 50H110V110M170 50H110M110 110V170H50M110 170H170" />
    {[[50, 50], [170, 50], [50, 170], [170, 170]].map(([x, y]) => <circle key={`${x}-${y}`} className={styles.node} cx={x} cy={y} r="17" />)}
    <rect className={styles.accent} x="86" y="86" width="48" height="48" rx="12" />
  </g>,
  // Identity
  <g key="brand">
    <circle className={styles.accent} cx="70" cy="154" r="38" />
    <rect className={styles.ink} x="116" y="28" width="76" height="76" rx="8" />
    <path className={styles.soft} d="M28 108L70 36L112 108Z" />
    <text className={styles.specimen} x="122" y="188">Aa</text>
  </g>,
  // Safety
  <g key="safe">
    <rect className={styles.outline} x="24" y="24" width="172" height="172" rx="16" />
    <path className={styles.node} d="M68 68L107 63L137 94L154 154L94 137L63 107Z" />
    <path className={styles.check} d="M92 122L119 128L107 74" />
  </g>,
];

function Hub({ names }) {
  const top = (i) => i * 128 + 4;
  return (
    <>
      <path className={styles.axis} d="M550 4V546M360 83V467M740 83V467" />
      {[3, 2, 1, 0].map((i) => (
        <g key={i} className={styles.layer} style={{ "--i": i }} transform={`translate(550 ${top(i)})`}>
          <g transform="matrix(0.866 0.36 -0.866 0.36 0 9)"><rect className={styles.edge} width="220" height="220" rx="18" /></g>
          <g transform="matrix(0.866 0.36 -0.866 0.36 0 0)">
            <rect className={styles.plane} width="220" height="220" rx="18" />
            {LAYERS[i]}
          </g>
        </g>
      ))}
      {names.map((name, i) => (
        <Label key={name} i={i} text={name} side={i % 2 ? "left" : "right"} y={top(i) + 79} from={[i % 2 ? 372 : 728, top(i) + 79]} />
      ))}
    </>
  );
}

// ---- Design & Product: one layout across three screens ----
function Design({ names }) {
  const half = Math.ceil(names.length / 2);
  return (
    <>
      <path className={styles.axis} d="M340 10V470M445 10V470M550 10V470M655 10V470M760 10V470" />
      <rect className={styles.device} x="340" y="54" width="420" height="286" rx="14" />
      <path className={styles.line} d="M508 340H592L604 394H496Z" />
      <rect className={styles.line} x="470" y="392" width="160" height="8" rx="4" />
      <circle className={styles.line} cx="360" cy="74" r="4" />
      <circle className={styles.line} cx="374" cy="74" r="4" />
      <circle className={styles.line} cx="388" cy="74" r="4" />
      <path className={styles.rule} d="M340 94H760" />
      <rect className={styles.line} x="364" y="120" width="170" height="16" rx="6" />
      <rect className={styles.line} x="364" y="144" width="130" height="16" rx="6" />
      <rect className={styles.soft} x="364" y="174" width="150" height="7" rx="3" />
      <rect className={styles.accent} x="368" y="202" width="86" height="28" rx="8" />
      <rect className={styles.select} x="360" y="194" width="102" height="44" />
      {[[360, 194], [462, 194], [360, 238], [462, 238]].map(([x, y]) => <rect key={`${x}-${y}`} className={styles.handle} x={x - 4} y={y - 4} width="8" height="8" />)}
      <path className={styles.cursor} d="M458 232V260L466 253L472 266L479 263L473 250H484Z" />
      <rect className={styles.soft} x="564" y="116" width="172" height="124" rx="10" />
      <circle className={styles.tintFill} cx="650" cy="178" r="36" />
      {[364, 492, 620].map((x) => <rect key={x} className={styles.soft} x={x} y="266" width="116" height="52" rx="8" />)}

      <g className={styles.float}>
      <rect className={styles.device} x="302" y="252" width="140" height="196" rx="16" />
      <rect className={styles.line} x="318" y="272" width="80" height="10" rx="4" />
      <rect className={styles.soft} x="318" y="292" width="108" height="54" rx="8" />
      <rect className={styles.accent} x="318" y="358" width="58" height="20" rx="6" />
      <rect className={styles.soft} x="318" y="388" width="50" height="44" rx="6" />
      <rect className={styles.soft} x="376" y="388" width="50" height="44" rx="6" />

      </g>

      <g className={styles.float} style={{ "--i": 1 }}>
      <rect className={styles.device} x="706" y="236" width="94" height="196" rx="18" />
      <rect className={styles.line} x="737" y="246" width="32" height="6" rx="3" />
      <rect className={styles.soft} x="718" y="264" width="70" height="54" rx="7" />
      <rect className={styles.line} x="718" y="330" width="58" height="8" rx="4" />
      <rect className={styles.soft} x="718" y="346" width="44" height="6" rx="3" />
      <rect className={styles.accent} x="718" y="364" width="70" height="20" rx="6" />
      <rect className={styles.soft} x="718" y="392" width="70" height="26" rx="6" />
      </g>

      {names.map((name, i) => {
        const right = i >= half;
        const row = right ? i - half : i;
        const y = 90 + row * 100;
        const from = right ? [[760, 110], [760, 190], [790, 290], [800, 390]][row] : [[340, 110], [340, 180], [302, 290], [302, 390]][row];
        return <Label key={name} i={row} text={name} side={right ? "right" : "left"} y={y} from={from} />;
      })}
    </>
  );
}

// ---- AI Automation: tools wired into agents, agents wired into the work ----
const allTools = toolRows.flat();
const toolsFor = (names) => names.map((name) => allTools.find((t) => t.name === name)).filter(Boolean);
const INPUTS = toolsFor(["Claude", "OpenAI", "n8n", "Zapier"]);
const OUTPUTS = toolsFor(["Slack", "Gmail", "Notion", "Airtable"]);
const STATIONS = [
  { side: "left", y: 130, d: "M486 218H420Q404 218 404 202V146Q404 130 388 130H340" },
  { side: "left", y: 350, d: "M486 262H420Q404 262 404 278V334Q404 350 388 350H340" },
  { side: "right", y: 130, d: "M614 218H680Q696 218 696 202V146Q696 130 712 130H760" },
  { side: "right", y: 350, d: "M614 262H680Q696 262 696 278V334Q696 350 712 350H760" },
];

function ToolNode({ tool, x, y, i }) {
  return (
    <g className={styles.float} style={{ "--i": i }}>
      <rect className={styles.device} x={x - 23} y={y - 23} width="46" height="46" rx="10" />
      <image href={`/brand/tools/${tool.logo}.svg`} x={x - 11} y={y - 11} width="22" height="22" />
    </g>
  );
}

function Automation({ names }) {
  const xs = [430, 510, 590, 670];
  const bus = (x, from, to) => `M${x} ${from}C${x} ${(from + to) / 2} ${550 + (x - 550) / 4} ${(from + to) / 2} ${550 + (x - 550) / 4} ${to}`;
  return (
    <>
      {xs.map((x, i) => (
        <g key={x}>
          <path className={styles.wire} d={bus(x, 61, 176)} />
          <path className={styles.wire} d={bus(x, 419, 304)} />
          <path className={styles.pulse} style={{ animationDelay: `${i * 0.6}s` }} d={bus(x, 61, 176)} pathLength="100" />
        </g>
      ))}
      {STATIONS.map(({ d }, i) => (
        <g key={d} className={styles.station}>
          <path className={styles.wire} d={d} />
          <path className={styles.pulse} style={{ animationDelay: `${i * 0.5}s` }} d={d} pathLength="100" />
        </g>
      ))}
      <circle className={styles.halo} cx="550" cy="240" r="104" />
      <rect className={styles.device} x="486" y="176" width="128" height="128" rx="28" />
      <image className={styles.float} href="/images/agents/relay.webp" x="496" y="206" width="48" height="60" />
      <image className={styles.float} style={{ "--i": 2 }} href="/images/agents/scout.webp" x="556" y="206" width="48" height="60" />
      <image className={styles.float} style={{ "--i": 1 }} href="/images/agents/sage.webp" x="522" y="212" width="56" height="70" />
      {INPUTS.map((tool, i) => <ToolNode key={tool.name} tool={tool} i={i} x={xs[i]} y={38} />)}
      {OUTPUTS.map((tool, i) => <ToolNode key={tool.name} tool={tool} i={i + 2} x={xs[i]} y={442} />)}
      {names.slice(0, STATIONS.length).map((name, i) => {
        const { side, y } = STATIONS[i];
        return <Label key={name} i={i} text={name} side={side} y={y} from={[side === "left" ? 340 : 760, y]} />;
      })}
    </>
  );
}

// ---- Safe AI: layers of checks around the agent ----
const SHIELD = "M0 -100L86 -66V8C86 58 50 88 0 108C-50 88 -86 58 -86 8V-66Z";
const RINGS = [2.1, 1.65, 1.2, 0.72];

function Safety({ names }) {
  const marks = [
    { side: "left", y: 130, from: [415.2, 128] },
    { side: "right", y: 230, from: [653, 230] },
    { side: "left", y: 350, from: [466, 316] },
  ];
  return (
    <>
      {RINGS.map((scale, i) => (
        <path key={scale} className={i === RINGS.length - 1 ? styles.core : styles.ring} style={{ "--i": i }}
          transform={`translate(550 236) scale(${scale})`} d={SHIELD} vectorEffect="non-scaling-stroke" />
      ))}
      <image className={styles.float} href="/images/agents/sage.webp" x="505" y="180" width="90" height="112" />
      {[[550, 26], [731, 214], [550, 414]].map(([x, y], i) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <g className={styles.pop} style={{ "--i": i }}>
            <circle className={styles.accent} r="12" />
            <path className={styles.tick} d="M-5 0L-1.5 3.5L5 -3.5" />
          </g>
        </g>
      ))}
      {names.map((name, i) => <Label key={name} i={i} text={name} {...marks[i]} />)}
    </>
  );
}

const DRAWINGS = { hub: Hub, design: Design, ai: Automation, safe: Safety };

export default function ServiceHero({ id }) {
  const services = id === "hub" ? [] : servicesForArea(id).map(({ record }) => record);
  if (id === "brand") return <BrandSpread services={services} />;

  const Drawing = DRAWINGS[id];
  const names = id === "hub" ? areasInOrder.map(({ record }) => record.name) : services.map(({ title }) => title);
  return (
    <div className={styles.stage} data-visual aria-hidden="true">
      <div className={styles.crop}>
        <svg className={styles.art} viewBox={`0 0 1100 ${id === "hub" ? 550 : 480}`}>
          <Drawing names={names} />
        </svg>
      </div>
      <ul className={styles.legend}>
        {names.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </div>
  );
}
