// Pictures for the Solutions and Services page heroes (owner, Dec 8, 2026). Every word in a picture comes from
// the page's own records; this file only chooses the composition and which records go into it.
import { caseStudyTagLogos } from "./caseStudyDetails.js";
import { departments } from "./departments.js";
import { departmentSolutions, solutionOrchestration } from "./solutionsPages.js";
import { areasInOrder, servicesForArea, servicesText } from "./servicesPages.js";

const logos = {
  ...caseStudyTagLogos,
  Canva: "canva",
  CapCut: "capcut",
  Gmail: "gmail",
  "Google Analytics": "google-analytics",
  "Google Search Console": "google-search-console",
  "Search Console": "google-search-console",
  "Google Sheets": "google-sheets",
  LinkedIn: "linkedin",
  "Meta Ad Library": "meta",
  "Meta Business Suite": "meta",
  Notion: "notion",
  "Premiere Pro": "premiere-pro",
  Shopify: "shopify",
  Slack: "slack",
  "Zoho CRM": "zoho",
};
export const toolLogoFor = (name) => logos[name];

// One composition per solution page.
const solutionTypes = {
  "consistent-posting": "fan",
  "found-online": "window",
  "leads-go-cold": "flow",
  prospecting: "window",
  "video-content": "gallery",
  proposals: "fan",
  "slow-replies": "chat",
  "manual-onboarding": "board",
  "client-updates": "window",
  reporting: "window",
  "invoice-chase": "flow",
  "admin-overload": "board",
  "tools-dont-talk": "orbit",
  "call-assistant": "chat",
  "meeting-notes": "fan",
  "design-intake": "board",
  "asset-variants": "gallery",
  "design-qa": "checks",
  "confusing-site": "window",
  "inconsistent-brand": "gallery",
  "is-it-safe": "checks",
  "review-my-agent": "flow",
  "marketing-team": "orbit",
};

export function solutionVisual(solution) {
  const flow = solutionOrchestration(solution);
  const type = solutionTypes[solution.slug] ?? "flow";
  return {
    type,
    // Solutions without their own workflow share a generic trigger; the page's problem line says more
    trigger: solution.workflow.trigger === "The problem shows up" ? solution.pain : flow.trig,
    steps: flow.ag.map(({ id, t }) => ({ agent: id, text: t })),
    points: (solution.slug === "is-it-safe" ? flow.checks : solution.with).filter((text) => text !== flow.out),
    outcome: flow.out,
    tools: [...new Set(flow.ag.flatMap(({ tools }) => tools ?? []))],
  };
}

const departmentTypes = { growth: "fan", cx: "chat", bizops: "window", admin: "orbit", designops: "board" };

// A department picture shows its own solutions and the problems they answer.
export function departmentVisual(department) {
  const list = departmentSolutions.filter(({ category }) => category.id === department.id);
  const [first, second = first] = list;
  const type = departmentTypes[department.id] ?? "fan";
  return {
    type,
    labels: [first.title, second.title],
    trigger: type === "window" ? first.title : first.pain,
    steps: list.map(({ title, agentIds }) => ({ agent: agentIds[0], text: title })),
    // The window has room for every problem; the other layouts already show the first two
    points: (type === "window" ? list : list.slice(2)).map(({ pain }) => pain),
    outcome: type === "window" ? first.pain : type === "orbit" ? department.name : second.pain,
    action: null,
  };
}

export const solutionsHubVisual = {
  type: "orbit",
  center: "vox",
  steps: departments.map(({ name }) => ({ text: name })),
  action: null,
};

export const servicesHubVisual = {
  type: "tiles",
  images: areasInOrder.map(({ record }) => ({ src: servicesText.heroImages[record.id], label: record.name })),
};

export function areaVisual(id) {
  const list = servicesForArea(id).map(({ record }) => record);
  const names = list.map(({ title }) => ({ text: title }));
  if (id === "design") {
    const [, , product, ui, web] = list;
    return { type: "window", trigger: ui.title, outcome: ui.deliverables[1], steps: names.slice(2, 6), points: web.deliverables.concat(product.deliverables[1]), action: null };
  }
  if (id === "ai") {
    const [first, ...rest] = list;
    const last = rest[rest.length - 1];
    return {
      type: "flow",
      labels: [first.title, last.title],
      trigger: first.deliverables[0],
      steps: rest.slice(0, -1).map(({ title }) => ({ text: title })),
      outcome: last.deliverables[0],
      action: null,
    };
  }
  if (id === "brand") return { type: "gallery", steps: names.slice(0, 5) };
  const [review, policy, releases] = list;
  return {
    type: "checks",
    trigger: review.title,
    points: [...review.deliverables, ...releases.deliverables.slice(1)],
    steps: [{ agent: "sage" }],
    outcome: policy.title,
  };
}

// About: the four kinds of work the company does, named as the Services pages name them.
export const aboutVisual = {
  type: "studio",
  points: areasInOrder.map(({ record }) => record.name),
};

const caseStudyTypes = {
  "lead-management-system": "flow",
  "ai-blog-automation-system": "fan",
  "agency-operations-platform": "orbit",
  "gita-voice-companion": "chat",
};

export function caseStudyVisual(page) {
  const type = caseStudyTypes[page.slug] ?? "flow";
  const { flow, capabilities, flowTitle } = page.solution;
  const steps = flow?.length ? flow.flatMap((step) => step.group ?? [step.text]) : capabilities.map(({ title }) => title);
  const base = { type, tools: page.works.tags, action: null };
  if (type === "flow") {
    const group = flow[0].group ?? [];
    return {
      ...base,
      labels: [page.works.label, page.title.replace(/ case study$/, "")],
      trigger: group.slice(0, 3).join(" · "),
      steps: flow.slice(1, 3).concat(flow[6]).map(({ text }) => ({ text })),
      outcome: flow[flow.length - 1].text,
      tools: group.slice(0, 2),
    };
  }
  if (type === "fan") {
    return { ...base, labels: [steps[0], steps[9]], trigger: steps[1], steps: [steps[4], steps[5], steps[6]].map((text) => ({ text })), outcome: steps[10], points: [steps[7], steps[8]] };
  }
  if (type === "orbit") return { ...base, steps: steps.slice(0, 6).map((text) => ({ text })), outcome: page.name };
  return { ...base, trigger: flowTitle, steps: steps.slice(0, 2).map((text) => ({ text })), points: steps.slice(2, 6), outcome: steps[6] };
}

export const websiteVisual = (study, project) => ({
  type: "shot",
  title: new URL(study.website).host.replace(/^www\./, ""),
  image: project?.image,
});
