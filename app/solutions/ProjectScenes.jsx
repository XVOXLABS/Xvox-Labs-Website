import {
  CalendarDays, Check, Cog, FileText, Globe, Mail, MapPin, Plane, Sparkles, UserRound,
} from "lucide-react";
import art from "../services/serviceArt.module.css";

// Still drawings for the project previews, on a 400 x 220 view box. They share the Services illustrations'
// shapes and colours and are not screenshots of the projects.
function Pane({ x, y, w, h, r = 12, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={art.panel} width={w} height={h} rx={r} />
      {children}
    </g>
  );
}

function Browser({ x = 50, y = 22, w = 300, h = 176, children }) {
  return (
    <Pane x={x} y={y} w={w} h={h} r={14}>
      <path className={art.guide} d={`M0 26H${w}`} />
      <circle className={art.accentFill} cx="16" cy="13" r="3" />
      <circle className={art.neutral} cx="27" cy="13" r="3" />
      <circle className={art.neutral} cx="38" cy="13" r="3" />
      {children}
    </Pane>
  );
}

function Icon({ as: Shape, x, y, size = 20, accent = false }) {
  return <Shape x={x} y={y} width={size} height={size} strokeWidth={1.6} className={accent ? art.accentInk : undefined} />;
}

function Bars({ x, y, widths, gap = 11 }) {
  return <g className={art.neutral}>
    {widths.map((width, i) => <rect key={i} x={x} y={y + i * gap} width={width} height="5" rx="2.5" />)}
  </g>;
}

export const projectScenes = {
  // An open book with a quiet sunrise, beside a conversation
  "speak-with-krishna": () => <>
    <circle className={art.guide} cx="124" cy="100" r="44" />
    <path className={art.accentLine} d="M100 100a24 24 0 0 1 48 0M124 62v-12M94 74l-9-9M154 74l9-9" />
    <path className={art.panel} d="M52 112c26-12 52-9 72 6 20-15 46-18 72-6v58c-26-9-52-6-72 8-20-14-46-17-72-8z" />
    <path className={art.line} d="M124 118v60" />
    <Bars x={68} y={128} widths={[40, 32, 38]} />
    <Bars x={140} y={128} widths={[40, 34, 28]} />
    <Pane x={228} y={42} w={132} h={52}><Bars x={18} y={17} widths={[92, 66]} gap={14} /></Pane>
    <Pane x={212} y={108} w={132} h={52}>
      <Icon as={Sparkles} x={14} y={16} accent />
      <Bars x={46} y={17} widths={[68, 50]} gap={14} />
    </Pane>
    <circle className={art.accentFill} cx="296" cy="180" r="3.5" />
    <circle className={art.neutral} cx="311" cy="180" r="3.5" />
    <circle className={art.neutral} cx="326" cy="180" r="3.5" />
  </>,

  // A drinks landing page: glass, straw and a sliced orange
  vjuice: () => <Browser>
    <image href="/brand/clients/vjuice.png" x="22" y="42" width="70" height="31" />
    <Bars x={22} y={90} widths={[110, 98, 104]} />
    <rect className={art.accentFill} x="22" y="134" width="62" height="18" rx="9" />
    <path className={art.panel} d="M185 66h62l-8 90a8 8 0 0 1-8 7h-30a8 8 0 0 1-8-7z" />
    <path className={art.accentFill} opacity="0.85" d="M189 96h54l-5 59a5 5 0 0 1-5 5h-34a5 5 0 0 1-5-5z" />
    <path className={art.line} d="M218 132l18-86h18" />
    <circle className={art.panel} cx="262" cy="130" r="27" />
    <circle className={art.accentLine} cx="262" cy="130" r="20" />
    <path className={art.accentLine} d="M262 110v40M242 130h40M248 116l28 28M276 116l-28 28" />
  </Browser>,

  // Precision machining: a flanged casting with dimensions and gears
  texelq: () => <>
    <circle className={art.panel} cx="148" cy="108" r="70" />
    <circle className={art.line} cx="148" cy="108" r="70" />
    <circle className={art.line} cx="148" cy="108" r="28" />
    <circle className={art.guide} cx="148" cy="108" r="49" strokeDasharray="4 5" />
    {[[148, 59], [197, 108], [148, 157], [99, 108]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} className={art.line} cx={cx} cy={cy} r="8" />)}
    <path className={art.guide} d="M62 108h172M148 24v168" strokeDasharray="10 4 2 4" />
    <path className={art.accentLine} d="M78 198h140M78 192v12M218 192v12" />
    <Pane x={256} y={34} w={104} h={72}>
      <Icon as={Cog} x={14} y={10} size={44} />
      <Icon as={Cog} x={56} y={30} size={30} accent />
    </Pane>
    <Pane x={256} y={118} w={104} h={62}>
      <image href="/brand/clients/texel.png" x="14" y="22" width="76" height="18" />
    </Pane>
  </>,

  // A lead pipeline in three stages
  "xvox-crm": () => <Browser x={30} w={340}>
    {[18, 124, 230].map((x, column) => (
      <g key={x} transform={`translate(${x} 40)`}>
        <rect className={art.neutral} width="92" height="7" rx="3.5" opacity="0.9" />
        {Array.from({ length: 3 - column }, (_, row) => (
          <Pane key={row} x={0} y={18 + row * 37} w={92} h={30} r={8}>
            <circle className={column === 2 ? art.accentFill : art.neutral} cx="15" cy="15" r="6" />
            <Bars x={29} y={9} widths={[48, 32]} gap={9} />
          </Pane>
        ))}
      </g>
    ))}
    <path className={art.accentLine} d="M112 112h8M217 74h9" />
    <Icon as={Check} x={266} y={108} size={22} accent />
  </Browser>,

  // Enquiry inbox and contact records
  "akshaya-leads": () => <Browser x={30} w={340}>
    <path className={art.guide} d="M100 26v150" />
    <Icon as={Mail} x={16} y={42} size={20} accent />
    <Bars x={44} y={50} widths={[38]} />
    <Icon as={Globe} x={16} y={76} size={20} />
    <Bars x={44} y={84} widths={[29]} />
    <Bars x={116} y={44} widths={[76]} />
    {[61, 98, 135].map((y, row) => (
      <Pane key={y} x={116} y={y} w={206} h={28} r={8}>
        <Icon as={UserRound} x={10} y={6} size={16} accent={row === 0} />
        <Bars x={35} y={7} widths={[67, 46]} gap={9} />
        <rect className={row === 0 ? art.accentFill : art.neutral} x="151" y="10" width="42" height="8" rx="4" />
      </Pane>
    ))}
  </Browser>,

  // A draft moving from the editor to the publishing calendar
  "ai-blog-automation": () => <Browser x={30} w={340}>
    <Pane x={17} y={43} w={180} h={119}>
      <Icon as={FileText} x={14} y={13} size={22} />
      <Bars x={45} y={15} widths={[92, 62]} />
      <Bars x={14} y={53} widths={[152, 132, 148, 117, 96]} />
    </Pane>
    <path className={art.accentLine} d="M197 102h22m-6-6 6 6-6 6" />
    <Pane x={221} y={57} w={102} h={91}>
      <Icon as={CalendarDays} x={30} y={13} size={42} />
      <Icon as={Sparkles} x={58} y={8} size={17} accent />
      <Bars x={20} y={67} widths={[62, 46]} />
    </Pane>
  </Browser>,

  // Lead tracker with a selected contact and its activity
  "lead-management": () => <Browser x={30} w={340}>
    <Bars x={17} y={44} widths={[74]} />
    {[67, 90, 113, 136].map((y, row) => (
      <g key={y}>
        <path className={art.guide} opacity=".45" d={`M17 ${y - 5}h178`} />
        <circle className={row === 1 ? art.accentFill : art.neutral} cx="22" cy={y + 5} r="4" />
        <Bars x={36} y={y + 2} widths={[60 - row * 5]} />
        <Bars x={120} y={y + 2} widths={[25 + row * 4]} />
        <Icon as={Check} x={176} y={y - 2} size={14} accent={row === 1} />
      </g>
    ))}
    <Pane x={210} y={40} w={113} h={121}>
      <Icon as={UserRound} x={13} y={13} size={24} accent />
      <Bars x={47} y={14} widths={[51, 35]} />
      <path className={art.guide} d="M23 56v44" />
      {[58, 79, 100].map((y, i) => (
        <g key={y}>
          <circle className={i === 2 ? art.accentFill : art.neutral} cx="23" cy={y} r="4" />
          <Bars x={39} y={y - 2} widths={[48 - i * 4]} />
        </g>
      ))}
    </Pane>
  </Browser>,

  // A mapped route paired with the itinerary
  "ai-travel-planner": () => <Browser x={30} w={340}>
    <Pane x={14} y={40} w={172} h={121}>
      <path className={art.guide} opacity=".55" d="M8 38l54 9 49-32 53 13M8 87l40-36 47 29 69-25M47 8l14 39-13 64M137 8l-16 53 30 51" />
      <path className={art.accentLine} strokeDasharray="3 5" d="M37 94c29-32 54 5 70-22 8-14 7-20 26-28" />
      <circle className={art.accentFill} cx="37" cy="94" r="4" />
      <Icon as={MapPin} x={121} y={21} size={24} accent />
    </Pane>
    <Icon as={Plane} x={202} y={42} size={18} accent />
    <Bars x={228} y={48} widths={[75]} />
    {[68, 100, 132].map((y, i) => (
      <Pane key={y} x={202} y={y} w={123} h={26} r={8}>
        <circle className={i === 0 ? art.accentFill : art.neutral} cx="14" cy="13" r="4" />
        <Bars x={27} y={11} widths={[70 - 9 * i]} />
      </Pane>
    ))}
  </Browser>,
};
