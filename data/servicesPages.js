import { agents } from "./agents.js";
import { items } from "./marketplace.js";
import { prototypeRoutes } from "./reviewRoutes.js";
import { servicePillars } from "./services.js";
import { serviceDetailIds } from "./serviceDetailIds.js";
import { solutionInfo, solutionsBySlug } from "./solutionsPages.js";

export const servicesHub = prototypeRoutes.find(({ hash }) => hash === "#services");
const serviceAreas = prototypeRoutes.filter(({ hash }) => hash.startsWith("#svc-"));
const serviceSections = prototypeRoutes.filter(({ hash }) => hash.startsWith("#service-"));
export const serviceAreaById = new Map(serviceAreas.map((entry) => [entry.record.id, entry]));
const sectionsById = new Map(serviceSections.map((entry) => [entry.record.id, entry]));

export function servicesForArea(area) {
  return serviceAreaById.get(area).record.serviceIds.map((id) => sectionsById.get(id));
}

export function serviceRelated(entry) {
  const { solutions } = entry.record;
  return {
    solutions: solutions.map((slug) => solutionsBySlug.get(slug)).filter(Boolean).map(solutionInfo),
    items: items.filter((item) => item.solutions.some((slug) => solutions.includes(slug))).slice(0, 4),
  };
}

// SERVICES-3 (Dec 1, 2026): labels and navigation copy for the owner's category page reference.
export const servicesText = {
  // Hero artwork of the four category pages (owner-approved AI renders, Dec 8, 2026).
  heroImages: {
    design: "/images/services/design.webp",
    ai: "/images/services/ai.webp",
    brand: "/images/services/brand.webp",
    safe: "/images/services/safe.webp",
  },
  // Overview page (owner's design, Dec 1, 2026): supporting text beside the heading, and the one dot colour that
  // differs from the area's own (Safe AI is purple there, Relay's agent colour).
  hubLead: "Human-led projects in design, AI automation, brand and Safe AI.",
  areaDots: { safe: "#8A5CF6" },
  explore: "Explore {name}",
  sisterCompany: "Sister company",
  bookPath: "Not sure yet",
  priceNote: "Fixed after a 30-minute call.",
  draftPriceTitle: "Set by the team before launch",
  sampleCatalogue: "Sample catalogue",
  indexTitle: "Pick the help you need.",
  deliverables: "What you get",
  relatedMaterials: "Similar in the Marketplace",
  seeAll: { label: "See all", href: "/marketplace" },
  serviceCount: "{count} services",
  relatedSolutionLabel: "Solution",
  otherServices: "Other services",
  bookingBannerTitle: "Human-led projects with clear scope.",
  packagedAutomation: {
    id: "packaged-automation",
    title: "Packaged automation",
    heading: "Don’t need a custom build?",
    summary: "Ready solutions by department, staffed by agents.",
    action: "Browse Solutions",
    href: "/solutions",
  },
};

// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-8): unverified delivery durations are not published,
// so the package durations and the "How long does it take?" question are removed.
// The report, package paths and FAQ are the structured version of safeReview() in prototype v5.
// The review manifest keeps the original flat extraction as well.
export const safeReview = {
  serviceName: "Safe AI Review",
  bannerTitle: "Is your AI ready to ship?",
  selfCheckHref: "/safe-ai/self-check",
  initialPath: "Full Review",
  builders: ["Lovable", "Bolt", "Cursor", "n8n", "Custom GPTs", "Claude projects", "Your own code"],
  packages: [
    { name: "Free self-check", text: "Ten questions, instant score.", price: "Free", cta: "Start now →" },
    { name: "Quick Scan", text: "Automated checks plus an expert pass.", path: "Quick Scan", cta: "Book a Quick Scan →" },
    { name: "Full Review", text: "Hands-on testing, report and walkthrough call.", path: "Full Review", cta: "Book a Full Review →", highlight: true },
    { name: "Fix Sprint", text: "We fix what the review found.", path: "Fix Sprint", cta: "Book a Fix Sprint →" },
    { name: "Ongoing", text: "A review before each major release.", path: "Ongoing reviews", cta: "Talk to us →", draftUnit: "/ month" },
  ],
  report: {
    verdict: "Ship with fixes",
    scores: [62, 74, 81, 58, 70],
    findings: [
      { severity: "High", text: "API key visible in the browser bundle" },
      { severity: "High", text: "Users can read other users’ chat history" },
      { severity: "Medium", text: "No spending limit on model calls" },
      { severity: "Medium", text: "No message telling users they are talking to AI" },
      { severity: "Low", text: "Error states give no next step" },
    ],
  },
  faq: [
    { question: "What do you need from us?", answer: "Access to a test environment, a short walkthrough, and the code or workflow export if you have one." },
    { question: "Do you fix the issues?", answer: "If you want. The Fix Sprint is a separate step, priced from the report." },
    { question: "Is this a certification?", answer: "No. It is an expert review of what we tested, at the time we tested it." },
  ],
};

export const areasInOrder = servicePillars.map(({ id }) => serviceAreaById.get(id));

// SERVICE-PAGES-1 (Dec 10, 2026): one page per service at /services/{area}/{id}. Built one at a time with the
// owner's approval; the list is in serviceDetailIds.js.
export const hasServicePage = (id) => serviceDetailIds.includes(id);
export const serviceDetailHref = ({ pillar, id }) => `/services/${pillar}/${id}`;

export function serviceDetail(area, id) {
  if (!hasServicePage(id) || !serviceAreaById.has(area)) return null;
  const entry = sectionsById.get(id);
  return entry && entry.record.pillar === area ? entry : null;
}

// Related links on a service page, only where the service's own text names them (owner's brief, Dec 10, 2026):
// the agents it names, the marketplace ("Some are already in the marketplace") and the free self-check.
const agentLink = (id) => {
  const agent = agents.find((entry) => entry.id === id);
  return { href: `/how-it-works/agents/${id}`, title: agent.name, text: agent.role, agent };
};
const relatedLinks = {
  "custom-agents": () => [agentLink("sage")],
  "content-systems": () => [agentLink("scout"), agentLink("quill")],
  "nano-tools": () => [{ href: "/marketplace", title: "Marketplace" }],
  "safe-review": () => [{ href: safeReview.selfCheckHref, title: safeReview.packages[0].name, text: safeReview.packages[0].text }],
};
export const serviceLinks = (id) => relatedLinks[id]?.() ?? [];

// Labels of the service page (owner's brief, Dec 10, 2026).
export const serviceDetailText = {
  sections: [
    { id: "what-we-do", label: "What we do" },
    { id: "how-we-do-it", label: "How we do it" },
    { id: "how-we-help-you", label: "How we help you" },
  ],
  sectionsLabel: "On this page",
  partOf: "Part of {name}",
  moreIn: "More in {name}",
  seeAll: "See all",
  viewService: "View service",
  // Agent cards (owner, Dec 10, 2026): second button to the agent profile.
  viewProfile: "View profile",
  related: "Related",
  // The four steps come from a category that shows them; AI Automation shows none (SERVICES-10).
  processFallback: "design",
};
