import Category from "@/components/ui/Category/Category";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import RevealWords from "../RevealWords/RevealWords";
import BlurWords from "../Orchestration/motion/BlurWords";

// Section heading: heading with the word reveal, optional lead and action. The label is not shown unless
// keepLabel is set (design refinement). `blur`: the heading reveals word by word from blur instead (homepage
// orchestration section, owner's brief, Dec 10, 2026).
export default function SectionHead({ eyebrow, title, lead, action, layout = "stack", tone = "light", keepLabel, blur = false, className = "" }) {
  return (
    <SectionHeader
      layout={layout}
      level={2}
      size="h2"
      className={className}
      keepLabel={keepLabel}
      eyebrow={eyebrow ? <Category color={tone === "dark" ? "var(--color-on-dark)" : "var(--color-ink)"}>{eyebrow}</Category> : null}
      title={blur ? <BlurWords text={title} /> : <RevealWords text={title} tone={tone} />}
      lead={lead}
      action={action}
    />
  );
}
