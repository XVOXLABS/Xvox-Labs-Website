// RELATED-1 (owner, Dec 8, 2026): each solution detail page shows only its related case studies.
// Speak with Krishna is the Bhagavad Gita AI experience listed in the brief.
export const projectsText = {
  title: "Case Studies",
  // Heading on solution detail pages (owner, Dec 10, 2026).
  relatedTitle: "Related Case Studies",
  // Drafted for the list page (Dec 8, 2026); awaiting the owner's review.
  listLead: "Websites, platforms and AI systems we have designed and built.",
  comingSoon: "Coming Soon",
};

export const projects = [
  {
    id: "speak-with-krishna",
    name: "Speak with Krishna",
    description: "An interactive AI conversation experience based on the Bhagavad Gita.",
  },
  {
    id: "vjuice",
    name: "VJuice",
    description: "Website UI/UX design and development for the VJuice brand.",
  },
  {
    id: "akshaya-holidays",
    name: "Akshaya Holidays",
    description: "Travel website design and development for Akshaya Holidays.",
    image: "/images/case-studies/akshaya-holidays.webp",
  },
  {
    id: "varun-architects",
    name: "Varun Architects",
    description: "A website showcasing architecture and interior design work.",
    image: "/images/case-studies/varun-architects.webp",
  },
  {
    id: "unthink",
    name: "Unthink AI",
    description: "A website for an AI-powered commerce platform.",
    image: "/images/case-studies/unthink-ai.webp",
  },
  {
    id: "texelq",
    name: "TexelQ",
    description: "A corporate website for global machined castings and sub-assemblies.",
  },
  {
    id: "xvox-crm",
    name: "Xvox ClientFlow CRM",
    description: "A CRM and client workflow management platform.",
  },
  {
    id: "akshaya-leads",
    name: "Akshaya Lead Generation",
    description: "A lead generation and management system.",
  },
  {
    id: "ai-blog-automation",
    name: "AI Blog Automation",
    description: "AI-powered automation for blog content and publishing.",
  },
  {
    id: "lead-management",
    name: "Lead Management System",
    description: "A system for tracking and managing leads.",
  },
  {
    id: "ai-travel-planner",
    name: "AI Travel Planner",
    description: "An AI-powered travel planning solution.",
  },
];

// Case studies related to each solution, by solution slug, judged from what each case study actually describes.
// A solution that is not listed has no related case study and shows no section. Only ids with a written case
// study page belong here (data/caseStudies.js or data/caseStudyDetails.js).
export const solutionCaseStudies = {
  "consistent-posting": ["ai-blog-automation"], // social media pack and posting plan
  "found-online": ["ai-blog-automation"], // SEO pack and AI-answer research
  "leads-go-cold": ["lead-management"], // enquiry capture, reply drafts and follow-ups
  "marketing-team": ["ai-blog-automation", "lead-management"], // content, search work and follow-up
  "admin-overload": ["xvox-crm"], // one database, no re-keying between tools
  "tools-dont-talk": ["xvox-crm", "lead-management"], // CRM, billing and projects; lead sources into one CRM
  "slow-replies": ["speak-with-krishna"], // AI chat and voice (owner's mapping, PROJECTS-1)
  "manual-onboarding": ["xvox-crm"], // contracts, e-signature and client portal
  "confusing-site": ["akshaya-holidays", "varun-architects", "unthink", "texelq"], // website design
  proposals: ["xvox-crm"], // quotes, proposal templates and contract drafting
  "invoice-chase": ["xvox-crm"], // overdue invoices and follow-up reminders
  reporting: ["lead-management"], // team analytics reports
};

export function caseStudiesFor(slug) {
  return (solutionCaseStudies[slug] ?? []).map((id) => projects.find((project) => project.id === id));
}
