// Blog content (owner, Dec 2, 2026). The titles, summaries, categories, read times, the first article's date and
// text, the call to action and the page wording are taken from the owner's two reference images and approved by
// the owner as the real content. Nothing else is invented: the other articles have no date and no full text yet,
// so their pages show the summary and say the full article is coming. The earlier prototype placeholder titles
// stay in data/pages/blog.js and are not shown.
export const blogText = {
  eyebrow: "Blog",
  title: "Insights, ideas and practical guides.",
  lead: "Explore the latest insights on artificial intelligence, business automation, technology and digital innovation from Xvox Labs.",
  filtersLabel: "Filter articles by category",
  all: "All",
  searchLabel: "Search articles",
  searchPlaceholder: "Search {count} articles",
  featured: "Featured",
  latestEyebrow: "Latest",
  latestTitle: "New articles.",
  author: "Xvox team",
  minutes: "{count} min read",
  readArticle: "Read article",
  empty: "No articles match your search.",
  clear: "Clear search and filters",
  pagination: "Pagination",
  previous: "Previous page",
  next: "Next page",
  results: "{count} articles shown",
  back: "← All articles",
  ctaLabel: "Want this built for you?",
  ctaText: "We design and run AI automation inside the tools you already use.",
  ctaButton: "Explore AI Automation →",
  ctaHref: "/services/ai",
  relatedEyebrow: "Keep reading",
  relatedTitle: "Related articles.",
  comingSoon: "The full article is coming soon.",
};

export const pageSize = 6;

// Filter chips. "topic" on an article decides which chip lists it.
export const blogTopics = [
  { id: "ai", label: "Artificial Intelligence" },
  { id: "business-automation", label: "Business Automation" },
  { id: "ai-tools", label: "AI Tools & Agents" },
  { id: "technology", label: "Technology & Development" },
];

export const featuredSlug = "how-to-automate-inbound-leads-without-losing-the-human-touch";

// Order: the featured article, then the "New articles" list in the order of the reference.
export const articles = [
  {
    slug: "how-to-automate-inbound-leads-without-losing-the-human-touch",
    title: "How to Automate Inbound Leads Without Losing the Human Touch",
    summary: "A practical workflow for capturing, qualifying and following up with enquiries.",
    category: "Business Automation", topic: "business-automation", minutes: 8, visual: "pills",
  },
  {
    slug: "n8n-vs-zapier-choosing-the-right-automation-tool",
    title: "n8n vs Zapier: Choosing the Right Automation Tool",
    summary: "Compare two common approaches to connecting business applications.",
    category: "Automation Tools", topic: "business-automation", minutes: 6, visual: "share", date: "2 Dec 2026",
    body: [
      "Zapier offers a visual approach to connecting applications, while n8n supports flexible workflows and can be self-hosted. The right choice depends on your integrations, technical resources and data requirements.",
      "Map one real workflow before choosing a tool. Check authentication, branching, error handling and maintenance requirements. Compare the cost at your expected usage rather than relying on the number of available integrations alone.",
    ],
    related: [
      "how-to-automate-inbound-leads-without-losing-the-human-touch",
      "five-workflows-every-small-business-can-automate",
      "ai-agents-vs-traditional-automation-what-should-you-use",
    ],
  },
  {
    slug: "five-workflows-every-small-business-can-automate",
    title: "Five Workflows Every Small Business Can Automate",
    summary: "Reduce repetitive administration with practical, low-risk workflows.",
    category: "Business Automation", topic: "business-automation", minutes: 5, visual: "bars",
  },
  {
    slug: "ai-agents-vs-traditional-automation-what-should-you-use",
    title: "AI Agents vs Traditional Automation: What Should You Use?",
    summary: "Understand when a rule-based workflow is enough and when AI can help.",
    category: "AI Tools & Agents", topic: "ai-tools", minutes: 7, visual: "target",
  },
  {
    slug: "monthly-automation-check-up",
    title: "Monthly Automation Check-Up",
    summary: "A short routine to catch broken runs before your customers do.",
    category: "Business Automation", topic: "business-automation", minutes: 4, visual: "boxes",
  },
  {
    slug: "ai-automation-tools-guide",
    title: "AI Automation Tools Guide",
    summary: "The tools worth learning first, and what each one is good at.",
    category: "AI Tools & Agents", topic: "ai-tools", minutes: 9, visual: "dots",
  },
  {
    slug: "understanding-mcp",
    title: "Understanding MCP",
    summary: "How AI tools connect to your apps, explained without the jargon.",
    category: "Technology", topic: "technology", minutes: 6, visual: "share",
  },
];
