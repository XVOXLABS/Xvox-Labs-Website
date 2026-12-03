// PROJECTS-3 (owner, Dec 3, 2026): one shared showcase ordered by solution category.
// Speak with Krishna is the Bhagavad Gita AI experience listed in the brief.
export const projectsText = {
  title: "Case Studies",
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

const websitePriorities = ["vjuice", "varun-architects", "unthink", "texelq"];
const operationsPriorities = ["xvox-crm", "lead-management", "texelq"];
const categoryPriorities = {
  growth: ["akshaya-leads", "xvox-crm", "lead-management", "ai-blog-automation"],
  cx: ["speak-with-krishna", "xvox-crm"],
  travel: ["akshaya-holidays", "ai-travel-planner"],
  design: websitePriorities,
  designops: websitePriorities,
  bizops: operationsPriorities,
  admin: operationsPriorities,
};

export function projectsFor(category) {
  const priorities = categoryPriorities[category] ?? [];
  const rank = new Map(priorities.map((id, index) => [id, index]));
  const rankOf = ({ id }) => rank.get(id) ?? priorities.length;
  return [...projects].sort((first, second) => rankOf(first) - rankOf(second));
}
