// Text for the "Four rules we keep" cards on /about (owner's design, Dec 2, 2026). The card titles and the one-line
// statements stay in data/pages/about.js; this file holds the short paragraph under each illustration and the
// sample labels inside the illustrations. All of it is taken from the owner's reference image, except "Approved" (the
// state the approval illustration changes to, requested by the owner on Dec 2, 2026). The illustrations
// are examples, not product screenshots, and are hidden from screen readers.
export const aboutRules = {
  notes: [
    "Every project starts with a written problem and a goal. The tool comes last.",
    "Nothing is sent, paid or changed until someone on your team has said yes.",
    "If a plain rule solves it, we build the plain rule. It is cheaper and easier to trust.",
    "You get the files, the documentation and the access. Nothing is held back.",
  ],
  problem: {
    steps: [
      { label: "Problem", sub: "Step 1" },
      { label: "Process", sub: "Step 2" },
      { label: "Tool", sub: "Last" },
    ],
    pill: "Name the problem first",
  },
  approval: { initial: "A", title: "Invoice reminders", sub: "12 drafts waiting for you", checkpoint: "Checkpoint", status: "Needs approval", done: "Approved", review: "Review", approve: "Approve" },
  plain: {
    question: "Does it need AI?",
    rows: [
      { task: "Send the weekly report", kind: "Simple automation", ai: false },
      { task: "Read messy supplier emails", kind: "AI agent", ai: true },
      { task: "Copy a form into a sheet", kind: "Simple automation", ai: false },
    ],
  },
  own: { left: ["Files", "Docs"], right: ["Workflows", "Access"] },
};
