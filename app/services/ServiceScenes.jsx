import {
  Accessibility, ArrowUpRight, BookOpen, Calendar, Check, CodeXml, Database,
  FileText, Folder, Image, Layers, LayoutTemplate, LockKeyhole, Mail, MessageCircle, MousePointer2,
  Network, Search, ShieldCheck, SlidersHorizontal, Sparkles, Users, Workflow, Zap,
} from "lucide-react";
import styles from "./serviceArt.module.css";

// All scenes share the same view box. SVG coordinates size the artwork, while the page tokens supply its colors.
function Pane({ x, y, w, h, browser = false, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={styles.panel} width={w} height={h} rx="14" />
      {browser && <>
        <path className={styles.guide} d={`M0 24H${w}`} />
        <circle className={`${styles.accentFill} ${styles.pulse}`} cx="15" cy="12" r="2.8" />
        <circle className={styles.neutral} cx="25" cy="12" r="2.8" />
        <circle className={styles.neutral} cx="35" cy="12" r="2.8" />
      </>}
      {children}
    </g>
  );
}

function Glyph({ icon: Icon, x, y, size = 21, accent = false }) {
  return <Icon x={x} y={y} width={size} height={size} strokeWidth={1.6} className={accent ? styles.accentInk : undefined} />;
}

function Tile({ x, y, icon, size = 44, accent = false }) {
  const inset = (size - 21) / 2;
  return <Pane x={x} y={y} w={size} h={size}><Glyph icon={icon} x={inset} y={inset} accent={accent} /></Pane>;
}

function Bars({ x, y, widths, gap = 11 }) {
  return <g className={styles.neutral}>
    {widths.map((width, index) => <rect key={index} x={x} y={y + index * gap} width={width} height="5" rx="2.5" />)}
  </g>;
}

function Wire({ d }) {
  return <>
    <path className={styles.guide} d={d} />
    <path className={styles.signal} d={d} pathLength="100" />
  </>;
}

function Person({ x, y, accent = false }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle className={accent ? styles.accentLine : styles.line} cy="-7" r="7" />
    <path className={styles.line} d="M-15 19C-15 0 15 0 15 19" />
  </g>;
}

function Checklist({ x, y, widths }) {
  return widths.map((width, index) => (
    <g key={index} transform={`translate(${x} ${y + index * 23})`}>
      <Glyph icon={Check} x={0} y={0} size={14} accent />
      <rect className={styles.neutral} x="22" y="5" width={width} height="5" rx="2.5" />
    </g>
  ));
}

function Toggle({ x, y, enabled = false }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect className={enabled ? `${styles.accentFill} ${styles.pulse}` : styles.neutral} width="31" height="16" rx="8" />
    <circle className={styles.panel} cx={enabled ? 23 : 8} cy="8" r="5.5" />
  </g>;
}

function AgentNode({ x, y }) {
  return <Pane x={x} y={y} w={65} h={60}>
    <text className={styles.letter} x="32.5" y="34">AI</text>
    <path className={`${styles.accentLine} ${styles.pulse}`} d="M21 43H44" />
  </Pane>;
}

export const serviceScenes = {
  "ux-research": () => <>
    <Wire d="M126 83C165 83 158 124 194 124M126 165C165 165 158 124 194 124" />
    <Pane x={32} y={54} w={94} h={58}>
      <Person x={23} y={25} />
      <Bars x={44} y={20} widths={[33, 24]} />
    </Pane>
    <Pane x={32} y={136} w={94} h={58}>
      <Person x={23} y={25} accent />
      <Bars x={44} y={20} widths={[29, 37]} />
    </Pane>
    <Pane x={194} y={71} w={124} h={106}>
      <Glyph icon={MessageCircle} x={15} y={14} accent />
      <Bars x={47} y={20} widths={[54, 38]} />
      <path className={styles.guide} d="M15 82H107" />
      <Wire d="M15 79H39L60 67H79L107 58" />
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="107" cy="58" r="4" />
    </Pane>
  </>,

  "ux-audit": () => <>
    <Pane x={42} y={51} w={193} h={144} browser>
      <path className={styles.guide} d="M21 109H169M21 48V109" />
      <rect className={styles.neutral} x="40" y="81" width="19" height="28" rx="4" />
      <rect className={styles.neutral} x="76" y="66" width="19" height="43" rx="4" />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="111" y="53" width="19" height="56" rx="4" />
      <rect className={styles.neutral} x="147" y="62" width="19" height="47" rx="4" />
      <Bars x={21} y={124} widths={[56]} />
    </Pane>
    <g className={styles.lift}>
      <Pane x={213} y={100} w={105} h={80}>
        <Glyph icon={Accessibility} x={12} y={10} accent />
        <Checklist x={12} y={36} widths={[53, 34]} />
      </Pane>
    </g>
  </>,

  "product-design": () => <>
    <Wire d="M104 119H143M216 119H254" />
    <Pane x={34} y={60} w={70} h={120}>
      <rect className={styles.neutral} x="12" y="16" width="46" height="29" rx="6" />
      <Bars x={12} y={56} widths={[40, 30, 46]} />
      <rect className={styles.neutral} x="12" y="94" width="46" height="12" rx="5" />
    </Pane>
    <Pane x={143} y={49} w={73} h={141}>
      <rect className={styles.neutral} x="12" y="17" width="49" height="46" rx="6" />
      <Glyph icon={LayoutTemplate} x={25} y={28} />
      <Bars x={12} y={75} widths={[45, 33]} />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="12" y="108" width="49" height="15" rx="5" />
    </Pane>
    <Pane x={254} y={60} w={70} h={120}>
      <Tile x={14} y={24} icon={Check} size={42} accent />
      <Bars x={13} y={83} widths={[43, 33]} />
    </Pane>
    <g className={styles.lift}><Glyph icon={MousePointer2} x={192} y={156} accent /></g>
  </>,

  "ui-design": () => <>
    <Pane x={41} y={42} w={278} h={164} browser>
      <path className={styles.guide} d="M56 24V164M220 24V164" />
      <Glyph icon={Layers} x={17} y={42} />
      <Glyph icon={Image} x={17} y={77} />
      <Glyph icon={SlidersHorizontal} x={17} y={113} />
      <rect className={styles.neutral} x="74" y="42" width="127" height="48" rx="8" />
      <path className={styles.line} d="M83 79L106 58 121 75 145 54 166 75" />
      <Bars x={74} y={105} widths={[82, 104, 66]} />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="171" y="128" width="30" height="16" rx="5" />
      <Bars x={232} y={49} widths={[32, 24, 35, 20]} />
      <circle className={styles.accentFill} cx="244" cy="116" r="9" />
      <circle className={styles.ink} cx="260" cy="116" r="9" />
    </Pane>
    <g className={styles.lift}><Glyph icon={MousePointer2} x={220} y={157} accent /></g>
  </>,

  web: () => <>
    <Pane x={35} y={51} w={232} h={137} browser>
      <rect className={styles.neutral} x="15" y="40" width="202" height="38" rx="7" />
      <Bars x={25} y={53} widths={[89, 62]} />
      <rect className={styles.neutral} x="15" y="94" width="58" height="24" rx="6" />
      <rect className={styles.neutral} x="86" y="94" width="58" height="24" rx="6" />
      <rect className={styles.neutral} x="157" y="94" width="60" height="24" rx="6" />
    </Pane>
    <path className={styles.guide} d="M150 188V202M123 202H177" />
    <Pane x={239} y={85} w={86} h={125}>
      <rect className={styles.neutral} x="12" y="14" width="62" height="33" rx="7" />
      <Bars x={12} y={60} widths={[48, 60, 37]} />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="12" y="96" width="62" height="13" rx="5" />
    </Pane>
    <g className={styles.lift}><Tile x={114} y={80} size={46} icon={CodeXml} accent /></g>
  </>,

  "design-system": () => <>
    <Wire d="M197 93H229M197 151H229" />
    <Pane x={44} y={49} w={153} h={150}>
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="33" cy="36" r="11" />
      <circle className={styles.ink} cx="70" cy="36" r="11" />
      <circle className={styles.neutral} cx="107" cy="36" r="11" />
      <text className={styles.letter} x="36" y="83">Aa</text>
      <Bars x={62} y={66} widths={[70, 49]} />
      <path className={styles.guide} d="M16 99H137" />
      <Toggle x={18} y={115} enabled />
      <Toggle x={64} y={115} />
      <Glyph icon={Layers} x={110} y={113} />
    </Pane>
    <Pane x={229} y={54} w={86} h={79}>
      <Glyph icon={LayoutTemplate} x={13} y={13} accent />
      <Bars x={13} y={47} widths={[57, 44]} />
    </Pane>
    <Pane x={229} y={141} w={86} h={52}>
      <Glyph icon={BookOpen} x={12} y={15} />
      <Bars x={41} y={20} widths={[32, 27]} />
    </Pane>
  </>,

  "nano-tools": () => <>
    <Wire d="M99 123H130M244 123H268" />
    <Tile x={50} y={98} size={49} icon={SlidersHorizontal} />
    <Pane x={130} y={57} w={114} h={132} browser>
      <rect className={styles.neutral} x="14" y="39" width="86" height="24" rx="6" />
      <Bars x={25} y={49} widths={[48]} />
      <rect className={styles.neutral} x="14" y="76" width="38" height="14" rx="5" />
      <rect className={styles.neutral} x="62" y="76" width="38" height="14" rx="5" />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="14" y="100" width="86" height="16" rx="5" />
    </Pane>
    <g className={styles.lift}><Tile x={268} y={98} size={49} icon={Check} accent /></g>
  </>,

  "white-label": () => <>
    <Wire d="M80 133V182H282V144" />
    <Pane x={46} y={50} w={142} h={99} browser>
      <Glyph icon={Layers} x={16} y={42} />
      <Bars x={48} y={45} widths={[67, 54, 75]} />
    </Pane>
    <g className={styles.lift}>
      <Pane x={167} y={73} w={145} h={90}>
        <Glyph icon={FileText} x={16} y={14} accent />
        <Bars x={47} y={18} widths={[77, 60]} />
        <Checklist x={16} y={48} widths={[94]} />
      </Pane>
    </g>
    <Tile x={157} y={161} size={45} icon={Users} accent />
  </>,

  "custom-agents": () => <>
    <Wire d="M124 124C175 124 177 64 239 64M124 124H239M124 124C175 124 177 184 239 184" />
    <AgentNode x={59} y={94} />
    <Tile x={239} y={42} icon={Zap} accent />
    <Tile x={239} y={102} icon={Database} />
    <Tile x={239} y={162} icon={ShieldCheck} accent />
    <circle className={`${styles.accentFill} ${styles.pulse}`} cx="183" cy="124" r="4" />
  </>,

  "ai-setup": () => <>
    <Pane x={43} y={43} w={274} h={162} browser>
      <path className={styles.guide} d="M77 24V162" />
      <Glyph icon={LockKeyhole} x={18} y={43} accent />
      <Bars x={13} y={79} widths={[46, 36, 49, 31]} />
      <Tile x={105} y={39} size={51} icon={Sparkles} accent />
      <Tile x={177} y={39} size={51} icon={MessageCircle} />
      <Tile x={105} y={101} size={51} icon={Workflow} />
      <Tile x={177} y={101} size={51} icon={Network} />
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="240" cy="63" r="4" />
    </Pane>
  </>,

  orchestration: () => <>
    <Wire d="M77 64C108 64 105 124 147 124M77 124H147M77 184C108 184 105 124 147 124M212 124H242" />
    <Tile x={33} y={42} icon={Database} />
    <Tile x={33} y={102} icon={Folder} />
    <Tile x={33} y={162} icon={Mail} />
    <AgentNode x={147} y={94} />
    <Pane x={242} y={76} w={85} h={96}>
      <Checklist x={12} y={17} widths={[39, 30, 34]} />
    </Pane>
  </>,

  training: () => <>
    <Pane x={75} y={39} w={210} h={106}>
      <Tile x={15} y={16} size={43} icon={BookOpen} accent />
      <Bars x={73} y={25} widths={[106, 78, 89]} />
      <path className={`${styles.accentLine} ${styles.pulse}`} d="M73 73H178" />
    </Pane>
    <path className={styles.guide} d="M180 145V157M160 157H200" />
    <Person x={104} y={187} />
    <g className={styles.lift}><Person x={180} y={187} accent /></g>
    <Person x={256} y={187} />
  </>,

  "seo-aeo": () => <>
    <Pane x={44} y={53} w={272} h={143} browser>
      <rect className={styles.neutral} x="15" y="38" width="238" height="25" rx="7" />
      <Glyph icon={Search} x={23} y={42} size={17} accent />
      <Bars x={48} y={47} widths={[81]} />
      <Glyph icon={MessageCircle} x={19} y={83} size={20} />
      <Bars x={48} y={87} widths={[83, 56, 73]} />
      <path className={styles.guide} d="M153 119H247" />
      <Wire d="M153 115L175 105 194 109 218 88 247 78" />
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="247" cy="78" r="4" />
    </Pane>
  </>,

  "brand-identity": () => <>
    <Pane x={42} y={48} w={154} h={152}>
      <circle className={styles.guide} cx="77" cy="73" r="40" fill="none" />
      <path className={styles.guide} d="M37 73H117M77 33V113" />
      <path className={`${styles.accentFill} ${styles.pulse}`} d="M77 38L106 90H48Z" />
      <circle className={styles.ink} cx="77" cy="71" r="12" />
      <Bars x={50} y={126} widths={[54]} />
    </Pane>
    <Pane x={211} y={48} w={107} h={88}>
      <text className={styles.letter} x="54" y="51">Aa</text>
      <Bars x={26} y={64} widths={[55]} />
    </Pane>
    <Pane x={211} y={147} w={107} h={53}>
      <circle className={styles.accentFill} cx="25" cy="26" r="11" />
      <circle className={styles.ink} cx="54" cy="26" r="11" />
      <circle className={styles.neutral} cx="83" cy="26" r="11" />
    </Pane>
  </>,

  "brand-assets": () => <>
    <Pane x={41} y={49} w={110} h={149}>
      <Glyph icon={Folder} x={16} y={16} accent />
      <Bars x={45} y={24} widths={[43]} />
      <path className={styles.guide} d="M16 54H93" />
      <Checklist x={16} y={67} widths={[48, 54, 38]} />
    </Pane>
    <Pane x={165} y={65} w={135} h={126}>
      <Glyph icon={Image} x={84} y={18} />
      <Bars x={67} y={54} widths={[53, 42]} />
    </Pane>
    <g className={styles.lift}>
      <Pane x={161} y={96} w={92} h={100}>
        <rect className={styles.neutral} x="14" y="13" width="64" height="35" rx="6" />
        <Glyph icon={Image} x={34} y={20} size={22} accent />
        <Bars x={14} y={62} widths={[58, 37]} />
      </Pane>
    </g>
  </>,

  "launch-kit": () => <>
    <Wire d="M208 116C234 116 232 75 257 75M208 116C234 116 232 167 257 167" />
    <Pane x={37} y={54} w={171} h={129} browser>
      <Glyph icon={ArrowUpRight} x={126} y={47} size={26} accent />
      <Bars x={17} y={51} widths={[84, 62, 47]} />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="17" y="95" width="70" height="15" rx="5" />
    </Pane>
    <Tile x={257} y={50} size={50} icon={Mail} />
    <Tile x={257} y={142} size={50} icon={Image} accent />
  </>,

  "social-creatives": () => <>
    <Wire d="M150 122H184M236 122H264" />
    <Pane x={47} y={40} w={103} h={167}>
      <circle className={styles.ink} cx="19" cy="20" r="4" />
      <Bars x={30} y={18} widths={[42]} />
      <rect className={styles.neutral} x="12" y="38" width="79" height="64" rx="7" />
      <path className={styles.line} d="M22 88L44 63 57 77 67 67 82 88" />
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="68" cy="55" r="5" />
      <Bars x={12} y={121} widths={[59, 75, 45]} />
    </Pane>
    <Tile x={184} y={96} size={52} icon={MessageCircle} />
    <g className={styles.lift}><Tile x={264} y={96} size={52} icon={Check} accent /></g>
  </>,

  "content-systems": () => <>
    <Wire d="M235 126H263" />
    <Pane x={35} y={55} w={200} h={143}>
      <Glyph icon={Calendar} x={15} y={12} accent />
      <Bars x={46} y={18} widths={[71]} />
      <path className={styles.guide} d="M13 46H187M13 72H187M13 98H187M13 124H187M53 46V124M100 46V124M147 46V124" />
      <rect className={styles.neutral} x="19" y="54" width="28" height="10" rx="4" />
      <rect className={styles.neutral} x="106" y="55" width="34" height="10" rx="4" />
      <rect className={`${styles.accentFill} ${styles.pulse}`} x="60" y="80" width="32" height="10" rx="4" />
      <rect className={styles.neutral} x="154" y="107" width="26" height="10" rx="4" />
    </Pane>
    <AgentNode x={263} y={96} />
  </>,

  "safe-review": () => <>
    <Pane x={47} y={46} w={175} h={156}>
      <Glyph icon={FileText} x={15} y={16} />
      <Bars x={47} y={20} widths={[81, 60]} />
      <Checklist x={15} y={51} widths={[112, 82, 100, 88]} />
    </Pane>
    <g className={styles.lift}>
      <Pane x={206} y={70} w={104} h={104}>
        <circle className={styles.guide} cx="52" cy="42" r="25" />
        <Glyph icon={ShieldCheck} x={38} y={27} size={28} accent />
        <Bars x={25} y={79} widths={[54]} />
      </Pane>
    </g>
    <Wire d="M222 185H258V174" />
  </>,

  "ai-policy": () => <>
    <Wire d="M170 127H198" />
    <Pane x={47} y={45} w={123} h={157}>
      <Glyph icon={FileText} x={14} y={14} size={28} accent />
      <Bars x={14} y={58} widths={[90, 73, 82, 54]} />
      <path className={styles.guide} d="M15 110H108" />
      <Glyph icon={LockKeyhole} x={16} y={120} accent />
    </Pane>
    <Pane x={198} y={63} w={116} h={121}>
      <Bars x={14} y={25} widths={[42, 37, 43]} gap={31} />
      <Toggle x={70} y={19} enabled />
      <Toggle x={70} y={50} />
      <Toggle x={70} y={81} enabled />
    </Pane>
  </>,

  "release-reviews": () => <>
    <Pane x={44} y={47} w={272} h={153}>
      <Glyph icon={Workflow} x={19} y={14} accent />
      <Bars x={55} y={20} widths={[89]} />
      <path className={styles.guide} d="M21 108H249M36 119V109M102 119V102M168 119V85M234 119V68" />
      <Wire d="M36 109L102 102 168 85 234 68" />
      <circle className={styles.panel} cx="36" cy="109" r="5" />
      <circle className={styles.panel} cx="102" cy="102" r="5" />
      <circle className={styles.panel} cx="168" cy="85" r="5" />
      <circle className={`${styles.accentFill} ${styles.pulse}`} cx="234" cy="68" r="5" />
      <Bars x={24} y={132} widths={[25]} />
      <Bars x={90} y={132} widths={[25]} />
      <Bars x={155} y={132} widths={[25]} />
      <Bars x={222} y={132} widths={[25]} />
    </Pane>
  </>,
};
