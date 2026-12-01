import { sectionBlocks } from "@/data/companyPages";
import { leadForm } from "@/data/site";
import { block, blocksByTag, display, homeSection } from "@/lib/content";

// The /book page's own wording and form options, shared by the page and the contact popup.
export function bookForm(entry) {
  const head = sectionBlocks(entry, 0);
  const body = sectionBlocks(entry, 1);
  // Options belong to the label before them (Interested in, Budget, Start).
  const byLabel = [];
  for (const b of body) {
    if (b.tag === "label") byLabel.push({ label: b.text, options: [] });
    else if (b.tag === "option") byLabel.at(-1).options.push(b.text);
  }
  const [name, email, company, interest, budget, start, tools, message] = byLabel.map(({ label }) => label);
  const home = homeSection(15);
  const groupOf = new Map(home.filter((b) => b.field === "interest" && b.group).map((b) => [b.text, b.group]));
  const interestOptions = byLabel[3].options;
  const groups = Object.entries(leadForm.groups).map(([key, label]) => ({
    label,
    options: interestOptions.slice(1).filter((text) => (groupOf.get(text) ?? "other") === key),
  }));
  return {
    title: block(head, "h1").text,
    lead: head.find(({ tag, hidden }) => tag === "p.lead" && !hidden)?.text,
    fields: {
      labels: { name, email, company, interest, budget, start, tools, message },
      interestDefault: interestOptions[0],
      interestGroups: groups,
      budgetOptions: byLabel[4].options,
      startOptions: byLabel[5].options,
      toolsPlaceholder: block(body, "input[placeholder]").text,
      submitLabel: blocksByTag(body, "button.btn").at(-1).text,
      note: display(block(home, "p")),
    },
  };
}
