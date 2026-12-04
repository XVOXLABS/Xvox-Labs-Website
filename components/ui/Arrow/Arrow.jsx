import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Arrow.module.css";

// The one arrow used by buttons and links (REF-16): lucide ArrowRight, 16px, stroke 2, decorative.
// Back links use ArrowLeft and in-page "scroll down" links use ArrowDown, in the same size and stroke.
const ICONS = { right: ArrowRight, left: ArrowLeft, down: ArrowDown };

export function Arrow({ direction = "right", className = "" }) {
  const Icon = ICONS[direction];
  return <Icon size={16} strokeWidth={2} aria-hidden="true" focusable="false" className={`${styles.arrow} ${className}`.trim()} />;
}

// Content in data/ keeps the prototype's arrow characters; they are replaced by the icon when shown.
const PATTERNS = [["left", /^\s*←\s*/], ["right", /\s*[→↗➜›]\s*$/], ["down", /\s*↓\s*$/]];

// "Ask Vox" buttons and links, and every "Get your AI plan" button and link, show no arrow (owner, Dec 4, 2026).
const PLAN_LABEL = /Get your (2-minute )?AI plan/;
export const isPlainLabel = (label) => typeof label === "string" && (label.includes("Ask Vox") || PLAN_LABEL.test(label));

export function splitArrow(label) {
  if (typeof label === "string") {
    for (const [direction, pattern] of PATTERNS) {
      if (pattern.test(label)) return { text: label.replace(pattern, ""), direction: isPlainLabel(label) ? null : direction };
    }
  }
  return { text: label, direction: null };
}

// A text link's label: 8px between the words and the icon, which never wraps away from its word.
// `direction` adds an icon to a label that has no arrow character of its own.
export default function ArrowLabel({ direction, children }) {
  const split = splitArrow(children);
  const side = split.direction ?? (isPlainLabel(children) ? null : direction);
  if (!side || typeof split.text !== "string") return split.text;
  const words = split.text.split(" ");
  if (side === "left") {
    const [first, ...rest] = words;
    return (
      <span>
        <span className={styles.keep}><Arrow direction="left" className={styles.before} />{first}</span>
        {rest.length ? ` ${rest.join(" ")}` : null}
      </span>
    );
  }
  const last = words.pop();
  return (
    <span>
      {words.length ? `${words.join(" ")} ` : null}
      <span className={styles.keep}>{last}<Arrow direction={side} className={styles.after} /></span>
    </span>
  );
}
