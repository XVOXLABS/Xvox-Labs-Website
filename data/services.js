// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-8): the prototype's service "timeline" values were
// removed because the durations are not verified.
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.
// SERVICES-1 (Dec 1, 2026): added section descriptions grounded in the existing summaries and deliverables.
// SERVICE-PAGES-1 (Dec 10, 2026): every service has its own page and `help` rows, drafted from its own text;
// draft: true marks rows awaiting the owner's approval. Service links go to /services/{area}/{id}.

export const servicePillars = [
  {
    "id": "design",
    "name": "Design & Product",
    "color": "#3D6BFF",
    "tint": "p4",
    "agent": "beacon",
    "line": "Research, UX, UI, websites, design systems and small tools people can actually use.",
    "serviceIds": [
      "ux-research",
      "ux-audit",
      "product-design",
      "ui-design",
      "web",
      "design-system",
      "nano-tools",
      "white-label"
    ]
  },
  {
    "id": "ai",
    "name": "AI Automation",
    "color": "#3DDBA4",
    "tint": "p3",
    "agent": "relay",
    "line": "Custom agents, AI workspace setup and orchestration across the AI tools you already pay for.",
    "serviceIds": [
      "custom-agents",
      "ai-setup",
      "orchestration",
      "training"
    ]
  },
  {
    "id": "brand",
    "name": "Brand & Marketing",
    "color": "#FF6B4A",
    "tint": "p2",
    "agent": "quill",
    "line": "SEO and AEO, identity, launch assets and social creatives that stay on brand everywhere.",
    "serviceIds": [
      "seo-aeo",
      "brand-identity",
      "brand-assets",
      "launch-kit",
      "social-creatives",
      "content-systems"
    ]
  },
  {
    "id": "safe",
    "name": "Safe AI",
    "color": "#111",
    "tint": "p1",
    "agent": "sage",
    "line": "Independent reviews of AI agents and vibe-coded apps, and the guardrails to keep them safe.",
    "serviceIds": [
      "safe-review",
      "ai-policy",
      "release-reviews"
    ]
  }
];

export function serviceHref({ pillar, id }) {
  return `/services/${pillar}/${id}`;
}

export const services = [
  {
    "id": "ux-research",
    "pillar": "design",
    "title": "AI-driven UX research",
    "summary": "Interviews, surveys and analytics, synthesised with AI and checked by researchers.",
    "description": "Use interviews, surveys and analytics to understand how people use your product. Researchers check the AI-assisted synthesis before it informs personas and journey maps.",
    "deliverables": [
      "Research plan and recruiting",
      "Interview and survey synthesis",
      "Personas and journey maps"
    ],
    "solutions": [],
    // SERVICE-PAGES-1 (Dec 10, 2026): "How we help you" rows on the service's own page, drafted only from its
    // description and deliverables; approved by the owner (Dec 10, 2026). Other services' rows await approval.
    "help": [
      { "title": "Know how people use your product", "text": "Interviews, surveys and analytics show how people use your product.", "draft": false },
      { "title": "AI synthesis, checked by researchers", "text": "AI helps synthesise what you collect. Researchers check that synthesis.", "draft": false },
      { "title": "Decisions grounded in personas and journeys", "text": "The checked synthesis then informs personas and journey maps.", "draft": false }
    ]
  },
  {
    "id": "ux-audit",
    "pillar": "design",
    "title": "UX, performance and accessibility audit",
    "summary": "A ranked list of what blocks your users, with the fix for each.",
    "description": "Find where usability, accessibility or site speed gets in the way of users. The audit ranks the issues and recommends a fix for each.",
    "deliverables": [
      "Heuristic and accessibility review",
      "Speed and Core Web Vitals check",
      "Prioritised fix list"
    ],
    "help": [
      { "title": "See where users get stuck", "text": "The audit looks at where usability, accessibility or site speed gets in the way of users.", "draft": true },
      { "title": "Issues ranked by what blocks users", "text": "The audit ranks the issues, so you can see what blocks your users.", "draft": true },
      { "title": "A fix for each issue", "text": "Each issue comes with a recommended fix.", "draft": true }
    ],
    "solutions": [
      "confusing-site"
    ]
  },
  {
    "id": "product-design",
    "pillar": "design",
    "title": "Product and UX design",
    "summary": "Flows and screens designed around the tasks people come to do.",
    "description": "Design product flows around the tasks people come to do. Use wireframes, prototypes and usability testing to work through how those tasks should feel on screen.",
    "deliverables": [
      "User flows",
      "Wireframes and prototypes",
      "Usability testing"
    ],
    "help": [
      { "title": "Flows built around people’s tasks", "text": "Product flows are designed around the tasks people come to do.", "draft": true },
      { "title": "Worked through in prototypes", "text": "Wireframes and prototypes work through how those tasks should feel on screen.", "draft": true },
      { "title": "Tested with people", "text": "Usability testing checks how those tasks feel on screen.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "ui-design",
    "pillar": "design",
    "title": "UI and visual design",
    "summary": "Interfaces that look finished and stay consistent.",
    "description": "Define the visual direction for your interface and apply it across detailed screens. Component specifications give the people building the interface a consistent design to work from.",
    "deliverables": [
      "Visual direction",
      "High-fidelity screens",
      "Component specs"
    ],
    "help": [
      { "title": "A clear visual direction", "text": "The visual direction for your interface is defined first.", "draft": true },
      { "title": "Applied across detailed screens", "text": "High-fidelity screens apply that direction across the interface.", "draft": true },
      { "title": "Specs your builders can follow", "text": "Component specs give the people building the interface a consistent design to work from.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "web",
    "pillar": "design",
    "title": "Website design and build",
    "summary": "Sites structured around what visitors need, set up for search and AI answers.",
    "description": "Plan the site around what visitors need to find and do. We design and build it with a content structure that supports search and AI answer engines.",
    "deliverables": [
      "Sitemap and content plan",
      "Design and build in Framer, Webflow or code",
      "SEO and AEO setup"
    ],
    "help": [
      { "title": "Planned around your visitors", "text": "The sitemap and content plan start from what visitors need to find and do.", "draft": true },
      { "title": "Designed and built in one place", "text": "We design and build the site in Framer, Webflow or code.", "draft": true },
      { "title": "Ready for search and AI answers", "text": "The content structure supports search and AI answer engines.", "draft": true }
    ],
    "solutions": [
      "confusing-site"
    ]
  },
  {
    "id": "design-system",
    "pillar": "design",
    "title": "Design systems and DesignOps",
    "summary": "Tokens, components and the workflow that keeps them used.",
    "description": "Document shared design decisions as tokens and reusable components. Set up a DesignOps workflow so the team can use and maintain the system in day-to-day work.",
    "deliverables": [
      "Tokens and component library",
      "Documentation",
      "DesignOps workflow"
    ],
    "help": [
      { "title": "Shared decisions, written down", "text": "Design decisions are documented as tokens and reusable components.", "draft": true },
      { "title": "Documented for the team", "text": "Documentation records how the tokens and components are used.", "draft": true },
      { "title": "A workflow that keeps it in use", "text": "A DesignOps workflow helps the team use and maintain the system day to day.", "draft": true }
    ],
    "solutions": [
      "inconsistent-brand",
      "design-intake"
    ]
  },
  {
    "id": "nano-tools",
    "pillar": "design",
    "title": "Nano tools and MVPs",
    "summary": "Small tools built around one problem. Some are already in the marketplace.",
    "description": "Start with one clearly defined problem and build a small tool around it. Depending on the project, we hand over the working tool or host it.",
    "deliverables": [
      "Problem framing",
      "A working tool",
      "Handover or hosting"
    ],
    "help": [
      { "title": "One clearly defined problem", "text": "Each tool starts with one clearly defined problem.", "draft": true },
      { "title": "A small tool that works", "text": "We build a small, working tool around that problem.", "draft": true },
      { "title": "Handed over or hosted", "text": "Depending on the project, we hand over the working tool or host it.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "white-label",
    "pillar": "design",
    "title": "White-label support for agencies",
    "summary": "Design and AI capacity under your agency’s name.",
    "description": "Add design and AI capacity under your agency’s name. Dedicated designers work within your existing process and brand, with flexible monthly capacity.",
    "deliverables": [
      "Dedicated designers",
      "Your process and brand",
      "Flexible monthly capacity"
    ],
    "help": [
      { "title": "Capacity under your name", "text": "Design and AI capacity, delivered under your agency’s name.", "draft": true },
      { "title": "Inside your process and brand", "text": "Dedicated designers work within your existing process and brand.", "draft": true },
      { "title": "Flexible month to month", "text": "Capacity is flexible from one month to the next.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "custom-agents",
    "pillar": "ai",
    "title": "Custom agents and workflows",
    "summary": "Agents built around your process, your tools and your approval rules.",
    "description": "Map your process and build agents and workflows around the tools your team uses. Human approval checkpoints and Sage checks follow the rules you set for the workflow.",
    "deliverables": [
      "Process mapping",
      "Agent and workflow build",
      "Human checkpoints and Sage checks"
    ],
    "help": [
      { "title": "Starts with your process", "text": "We map your process first.", "draft": true },
      { "title": "Built around your tools", "text": "Agents and workflows are built around the tools your team uses.", "draft": true },
      { "title": "Your approval rules", "text": "Human approval checkpoints and Sage checks follow the rules you set for the workflow.", "draft": true }
    ],
    "solutions": [
      "admin-overload"
    ]
  },
  {
    "id": "ai-setup",
    "pillar": "ai",
    "title": "AI workspace setup",
    "summary": "Claude, ChatGPT, Grok or Muse set up properly for your team: projects, skills, connectors and permissions.",
    "description": "Configure your team’s AI workspace around the way people work and the access they need. Set up projects, skills, custom instructions and connections to the tools your team uses.",
    "deliverables": [
      "Workspace and permissions",
      "Skills and custom instructions",
      "Connectors to your tools"
    ],
    "help": [
      { "title": "Set up the way your team works", "text": "Your AI workspace is configured around how people work and the access they need.", "draft": true },
      { "title": "Projects, skills and instructions", "text": "Projects, skills and custom instructions are set up for your team.", "draft": true },
      { "title": "Connected to your tools", "text": "Connectors link the workspace to the tools your team uses.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "orchestration",
    "pillar": "ai",
    "title": "Multi-tool AI orchestration",
    "summary": "Make the AI tools you already pay for work together, end to end.",
    "description": "Review how your existing AI tools fit into a single workflow. We design and test the handoffs between tools, then hand the workflow over to your team.",
    "deliverables": [
      "Tool audit",
      "Orchestration design",
      "Build, test and hand over"
    ],
    "help": [
      { "title": "Start from the tools you have", "text": "A tool audit reviews how your existing AI tools fit into a single workflow.", "draft": true },
      { "title": "Handoffs designed and tested", "text": "We design and test the handoffs between tools.", "draft": true },
      { "title": "Handed over to your team", "text": "The workflow is then handed over to your team.", "draft": true }
    ],
    "solutions": [
      "tools-dont-talk"
    ]
  },
  {
    "id": "training",
    "pillar": "ai",
    "title": "Team enablement and training",
    "summary": "Hands-on sessions so your team uses AI well, and safely.",
    "description": "Give people hands-on practice with AI for the work they do in their role. Workshops cover prompts, skills and when to apply your team’s usage policy.",
    "deliverables": [
      "Role-based workshops",
      "Prompt and skill libraries",
      "Usage policy walkthrough"
    ],
    "help": [
      { "title": "Practice for each role", "text": "Workshops give people hands-on practice with AI for the work they do in their role.", "draft": true },
      { "title": "Prompts and skills to reuse", "text": "Prompt and skill libraries keep what the team learns in one place.", "draft": true },
      { "title": "Clear on your usage policy", "text": "Sessions cover when to apply your team’s usage policy.", "draft": true }
    ],
    "solutions": []
  },
  {
    "id": "seo-aeo",
    "pillar": "brand",
    "title": "SEO and AEO",
    "summary": "Get found on Google and quoted in AI answers from ChatGPT, Perplexity, Gemini and Claude.",
    "description": "Review the technical setup of your site for search and structure pages around the questions people ask. Track search visibility and citations in AI answers to see how the content is being found.",
    "deliverables": [
      "Technical SEO audit and fixes",
      "Answer-ready pages and structured data",
      "Monthly search and AI citation tracking"
    ],
    "help": [
      { "title": "A technical base for search", "text": "We review the technical setup of your site for search and fix what the audit finds.", "draft": true },
      { "title": "Pages that answer questions", "text": "Pages are structured around the questions people ask, with structured data.", "draft": true },
      { "title": "Tracked every month", "text": "Monthly tracking shows search visibility and citations in AI answers.", "draft": true }
    ],
    "solutions": [
      "found-online"
    ]
  },
  {
    "id": "brand-identity",
    "pillar": "brand",
    "title": "Brand identity",
    "summary": "Positioning, logo, colour and type that hold together.",
    "description": "Define how your brand is positioned, then translate that direction into a logo, colour and typography system. Brand guidelines capture those decisions for future design work.",
    "deliverables": [
      "Brand strategy",
      "Identity system",
      "Brand guidelines"
    ],
    "help": [
      { "title": "Positioning first", "text": "We define how your brand is positioned.", "draft": true },
      { "title": "One identity system", "text": "That direction becomes a logo, colour and typography system.", "draft": true },
      { "title": "Guidelines for future work", "text": "Brand guidelines capture those decisions for future design work.", "draft": true }
    ],
    "solutions": [
      "inconsistent-brand"
    ]
  },
  {
    "id": "brand-assets",
    "pillar": "brand",
    "title": "Brand assets and guidelines",
    "summary": "Templates and rules so every teammate and every agent stays on brand.",
    "description": "Give teammates and agents a shared set of templates, assets and writing guidance. An organised asset library and a voice and tone guide make the rules easier to apply across materials.",
    "deliverables": [
      "Template library",
      "Voice and tone guide",
      "Organised asset library"
    ],
    "help": [
      { "title": "One shared set", "text": "Teammates and agents work from a shared set of templates and assets.", "draft": true },
      { "title": "One voice to write in", "text": "A voice and tone guide gives everyone the same writing guidance.", "draft": true },
      { "title": "Easy to find and apply", "text": "An organised asset library makes the rules easier to apply across materials.", "draft": true }
    ],
    "solutions": [
      "inconsistent-brand"
    ]
  },
  {
    "id": "launch-kit",
    "pillar": "brand",
    "title": "Launch asset kits",
    "summary": "Everything a product launch needs, designed as one set.",
    "description": "Create a coordinated set of visuals for a product launch. The same design direction runs through landing page assets, emails and ad creatives.",
    "deliverables": [
      "Launch visuals",
      "Landing page assets",
      "Email and ad creatives"
    ],
    "help": [
      { "title": "Designed as one set", "text": "Your product launch gets a coordinated set of visuals.", "draft": true },
      { "title": "For your landing page", "text": "Landing page assets follow the same design direction.", "draft": true },
      { "title": "For emails and ads", "text": "Email and ad creatives follow that direction too.", "draft": true }
    ],
    "solutions": [
      "asset-variants"
    ]
  },
  {
    "id": "social-creatives",
    "pillar": "brand",
    "title": "Social media creatives",
    "summary": "On-brand posts and carousels on a steady rhythm.",
    "description": "Create a monthly set of on-brand posts and carousels. Your team gets reusable templates and an approval workflow for reviewing new creative.",
    "deliverables": [
      "Monthly creative set",
      "Templates for your team",
      "Approval workflow"
    ],
    "help": [
      { "title": "A steady monthly set", "text": "Each month brings a set of on-brand posts and carousels.", "draft": true },
      { "title": "Templates your team can reuse", "text": "Your team gets reusable templates in the same style.", "draft": true },
      { "title": "You review new creative", "text": "An approval workflow lets you review new creative.", "draft": true }
    ],
    "solutions": [
      "consistent-posting"
    ]
  },
  {
    "id": "content-systems",
    "pillar": "brand",
    "title": "Content systems",
    "summary": "A content engine your team runs, with Quill and Scout doing the heavy lifting.",
    "description": "Set up a content strategy, calendar and workflow your team can run. Configure Scout for research and Quill for content tasks within that workflow.",
    "deliverables": [
      "Content strategy",
      "Calendar and workflow",
      "Agent setup"
    ],
    "help": [
      { "title": "A strategy your team runs", "text": "We set up a content strategy your team can run.", "draft": true },
      { "title": "A calendar and workflow", "text": "A content calendar and workflow organise the work.", "draft": true },
      { "title": "Scout and Quill do the heavy lifting", "text": "Scout handles research and Quill handles content tasks within that workflow.", "draft": true }
    ],
    "solutions": [
      "consistent-posting",
      "found-online"
    ]
  },
  {
    "id": "safe-review",
    "pillar": "safe",
    "title": "Safe AI Review",
    "summary": "Is your AI ready to ship? We check it and give a clear verdict.",
    "description": "We check your AI agent or app across five areas and give a verdict on whether it is ready to ship. The report brings together scores, ranked findings and a plan for fixes.",
    "deliverables": [
      "Verdict: ship, fix or don’t ship",
      "Scores across five areas",
      "Ranked findings and a fix plan"
    ],
    "help": [
      { "title": "A clear verdict", "text": "You get a verdict on whether your AI is ready to ship: ship, fix or don’t ship.", "draft": true },
      { "title": "Checked across five areas", "text": "We check your AI agent or app across five areas and score each one.", "draft": true },
      { "title": "Ranked findings and a fix plan", "text": "The report ranks the findings and sets out a plan for fixes.", "draft": true }
    ],
    "solutions": [
      "is-it-safe",
      "review-my-agent"
    ]
  },
  {
    "id": "ai-policy",
    "pillar": "safe",
    "title": "AI usage policy and guardrails",
    "summary": "Clear rules for how your team and your agents use AI.",
    "description": "Set clear rules for how staff and agents use AI in your organisation. Capture those rules in a policy and a short staff guide, with guardrail settings for the tools in scope.",
    "deliverables": [
      "Policy document",
      "Staff one-pager",
      "Guardrail settings"
    ],
    "help": [
      { "title": "Clear rules for people and agents", "text": "We set clear rules for how staff and agents use AI in your organisation.", "draft": true },
      { "title": "A policy and a short guide", "text": "The rules are captured in a policy document and a staff one-pager.", "draft": true },
      { "title": "Guardrails in your tools", "text": "Guardrail settings apply the rules in the tools in scope.", "draft": true }
    ],
    "solutions": [
      "is-it-safe"
    ]
  },
  {
    "id": "release-reviews",
    "pillar": "safe",
    "title": "Release-by-release reviews",
    "summary": "A Safe AI check before every major release.",
    "description": "Review your AI before each major release and check for regressions. Track how findings change from one release to the next in a trend report.",
    "deliverables": [
      "A review per release",
      "Regression checks",
      "Trend report"
    ],
    "help": [
      { "title": "Before each major release", "text": "Your AI is reviewed before each major release.", "draft": true },
      { "title": "Checked for regressions", "text": "Each review checks for regressions since the last release.", "draft": true },
      { "title": "Trends across releases", "text": "A trend report tracks how findings change from one release to the next.", "draft": true }
    ],
    "solutions": [
      "review-my-agent"
    ]
  }
];
