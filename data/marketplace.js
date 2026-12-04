// Marketplace catalogue (owner, Dec 4, 2026; CLAUDE.md MARKET-1): only the products in the owner's two
// marketplace content documents, with their descriptions, "What you get" lists, tools and connected agents.
// It replaces the prototype's sample catalogue. No prices were supplied. `agentRole` is the role as the
// product document words it, where it differs from the agent's own; `supportAgent` is a second agent.
// `solutions` links a product to existing use cases; the documents do not give these links.
// A type with no products (templates) is not shown on the site.

export const itemTypes = {
  "blueprint": {
    "name": "Blueprint",
    "glyph": "▦",
    "tint": "p1"
  },
  "skill": {
    "name": "Claude skill",
    "glyph": "✦",
    "tint": "p2"
  },
  "auto": {
    "name": "Automation pack",
    "glyph": "⇄",
    "tint": "p3"
  },
  "tool": {
    "name": "Micro tool",
    "glyph": "◧",
    "tint": "p4"
  },
  "tpl": {
    "name": "Template",
    "glyph": "▤",
    "tint": "p2"
  }
};

export const items = [
  {
    "id": "bp-lead-management",
    "type": "blueprint",
    "name": "Intelligent lead management blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "agentRole": "Sales & Operations agent",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "Meta Ads",
      "Claude AI",
      "ElevenLabs",
      "Vobiz",
      "WhatsApp",
      "Google Sheets",
      "Excel / CSV"
    ],
    "description": "Capture, qualify and manage leads with AI-powered customer analysis, intelligent lead routing, follow-up reminders and centralized sales management.",
    "includes": [
      "Centralized lead management system",
      "Multi-channel lead capture workflows",
      "AI-powered lead qualification and scoring",
      "Intelligent lead routing and assignment",
      "Customer requirement summaries and sales strategies",
      "Sales pipeline and follow-up management",
      "Team performance analytics and reporting"
    ]
  },
  {
    "id": "bp-knowledge",
    "type": "blueprint",
    "name": "Conversational AI knowledge blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "scout",
    "agentRole": "Research & Knowledge agent",
    "solutions": [],
    "tools": [
      "OpenAI",
      "Supabase",
      "pgvector",
      "Google Authentication"
    ],
    "description": "Transform specialized knowledge into interactive AI experiences with contextual answers, natural voice conversations and intelligent knowledge retrieval.",
    "includes": [
      "Conversational AI system design",
      "RAG-based knowledge retrieval workflow",
      "Knowledge ingestion and vector search",
      "Context-aware AI response generation",
      "Interactive voice conversation experience",
      "Digital knowledge reader",
      "Daily knowledge and reflection experience"
    ]
  },
  {
    "id": "bp-blog-content",
    "type": "blueprint",
    "name": "Blog & content automation blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting"
    ],
    "tools": [
      "Claude AI",
      "Claude Cowork",
      "Claude Scheduling"
    ],
    "description": "Streamline content creation with scheduled AI workflows, intelligent topic discovery, brand-focused writing and content review processes.",
    "includes": [
      "AI-powered topic research workflow",
      "Automated blog content generation",
      "Brand-specific content instructions",
      "SEO, AEO and GEO optimization instructions",
      "Scheduled content creation workflows",
      "Reusable AI writing prompts",
      "Content review and approval workflow"
    ]
  },
  {
    "id": "bp-business-ops",
    "type": "blueprint",
    "name": "Business operations management blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "agentRole": "Sales & Operations agent",
    "solutions": [
      "admin-overload"
    ],
    "tools": [
      "Google Authentication",
      "Email",
      "Web Browser"
    ],
    "description": "Simplify everyday business operations with a centralized system for employee management, project coordination, attendance, payroll and client administration.",
    "includes": [
      "Centralized business management system",
      "Employee attendance and timesheet management",
      "Employee leave management workflows",
      "Project and task assignment",
      "Employee and manager payroll workflows",
      "Client onboarding management",
      "Quotation and invoice management",
      "Employee, manager and administrator dashboards"
    ]
  },
  {
    "id": "bp-travel-planning",
    "type": "blueprint",
    "name": "AI travel planning blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "scout",
    "solutions": [],
    "tools": [
      "AI Models",
      "Map APIs",
      "Flight APIs",
      "Hotel APIs",
      "AWS"
    ],
    "description": "Turn travel preferences into personalized itineraries with conversational AI, intelligent travel recommendations and interactive destination maps.",
    "includes": [
      "Conversational AI travel assistant",
      "Personalized itinerary generation",
      "Day-by-day travel planning workflows",
      "Interactive destination maps",
      "Flight recommendation system",
      "Hotel recommendation system",
      "User registration and authentication",
      "Travel planning web interface"
    ]
  },
  {
    "id": "bp-voice-engagement",
    "type": "blueprint",
    "name": "AI voice & customer engagement blueprint",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "agentRole": "Sales & Operations agent",
    "solutions": [
      "slow-replies",
      "call-assistant"
    ],
    "tools": [
      "ElevenLabs",
      "Vobiz",
      "Meta WhatsApp",
      "SIP Trunk",
      "CRM APIs",
      "Framer"
    ],
    "description": "Automate customer interactions with intelligent voice agents that handle inbound calls, outbound enquiries and WhatsApp conversations while keeping customer information connected to your CRM.",
    "includes": [
      "AI-powered inbound voice agent",
      "AI-powered outbound calling workflow",
      "Natural voice conversations",
      "WhatsApp AI conversation integration",
      "Telephony and SIP integration",
      "Call transcripts and conversation history",
      "CRM integration and call logging",
      "Website conversational AI widget"
    ]
  },
  {
    "id": "sk-lead-qualifier",
    "type": "skill",
    "name": "Lead qualifier",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Identify high-potential customers by analyzing travel enquiries and classifying leads based on their sales potential.",
    "includes": [
      "Customer enquiry analysis",
      "Hot, Warm and Cold lead classification",
      "Lead prioritization for sales teams"
    ]
  },
  {
    "id": "sk-enquiry-summarizer",
    "type": "skill",
    "name": "Travel enquiry summarizer",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Turn detailed customer enquiries into clear, structured summaries that help sales teams quickly understand travel requirements.",
    "includes": [
      "Customer requirement analysis",
      "Structured travel enquiry summaries",
      "Concise customer context for sales teams"
    ]
  },
  {
    "id": "sk-closing-strategy",
    "type": "skill",
    "name": "Sales closing strategy writer",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Create personalized sales strategies based on customer requirements to help your team approach sales conversations more effectively.",
    "includes": [
      "Customer requirement analysis",
      "Personalized sales strategy drafts",
      "Suggested sales closing approaches"
    ]
  },
  {
    "id": "sk-topic-researcher",
    "type": "skill",
    "name": "Content topic researcher",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "scout",
    "solutions": [
      "consistent-posting"
    ],
    "tools": [
      "Claude",
      "Web Search"
    ],
    "description": "Discover relevant content ideas and research opportunities aligned with your business, target audience and marketing goals.",
    "includes": [
      "Business-focused topic research",
      "Relevant and trending content ideas",
      "Ranked topic recommendations",
      "Supporting research and topic insights"
    ]
  },
  {
    "id": "sk-seo-blog-writer",
    "type": "skill",
    "name": "SEO blog writer",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting",
      "found-online"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Turn selected topics into structured, search-optimized blog articles that align with your brand voice and audience requirements.",
    "includes": [
      "SEO-focused blog drafts",
      "Structured article headings and content",
      "Brand-aligned writing",
      "SEO, AEO and GEO optimization guidance"
    ]
  },
  {
    "id": "sk-content-auditor",
    "type": "skill",
    "name": "Content quality auditor",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting",
      "found-online"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Review blog content for quality, clarity, brand consistency and search optimization before publication.",
    "includes": [
      "Content quality assessment",
      "Editorial and accuracy review",
      "SEO, AEO and GEO evaluation",
      "Actionable improvement recommendations"
    ]
  },
  {
    "id": "sk-social-content",
    "type": "skill",
    "name": "Social media content creator",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Transform existing blog articles into engaging social media content tailored to different platforms and audiences.",
    "includes": [
      "Blog-to-social content repurposing",
      "LinkedIn post drafts",
      "Instagram caption drafts",
      "Platform-specific content suggestions",
      "Social media carousel content"
    ]
  },
  {
    "id": "sk-brand-visual",
    "type": "skill",
    "name": "Brand visual designer",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting",
      "inconsistent-brand"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Create visual content concepts that complement your marketing content and align with your brand identity.",
    "includes": [
      "Brand-aligned visual concepts",
      "Blog cover design briefs",
      "Social media visual suggestions",
      "Image generation prompts",
      "Creative direction for marketing visuals"
    ]
  },
  {
    "id": "sk-weekly-content-review",
    "type": "skill",
    "name": "Weekly content reviewer",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting"
    ],
    "tools": [
      "Claude"
    ],
    "description": "Review your weekly content activities and available performance information to identify opportunities for improving your content strategy.",
    "includes": [
      "Weekly content review",
      "Content performance insights based on supplied data",
      "Content improvement recommendations",
      "Suggestions for upcoming content topics"
    ]
  },
  {
    "id": "au-lead-router",
    "type": "auto",
    "name": "Lead router",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "XVOX Travel CRM"
    ],
    "description": "Automatically organize domestic and international travel enquiries and direct them to the appropriate sales team, reducing manual lead assignment.",
    "includes": [
      "Travel enquiry classification",
      "Domestic and international lead routing",
      "Sales team assignment workflow",
      "Centralized lead distribution"
    ]
  },
  {
    "id": "au-blog-drafting",
    "type": "auto",
    "name": "Scheduled blog drafting",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "solutions": [
      "consistent-posting"
    ],
    "tools": [
      "Claude Cowork",
      "Claude Scheduling"
    ],
    "description": "Create blog content consistently with scheduled AI-powered writing workflows, without manually starting the content creation process every time.",
    "includes": [
      "Recurring blog creation workflow",
      "Configurable content instructions",
      "Scheduled AI content generation",
      "Blog drafts for human review"
    ]
  },
  {
    "id": "au-blog-automation",
    "type": "auto",
    "name": "Complete blog automation",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "quill",
    "supportAgent": "scout",
    "solutions": [
      "consistent-posting",
      "found-online"
    ],
    "tools": [
      "Claude",
      "Google Drive",
      "Google Docs",
      "Slack"
    ],
    "description": "Bring topic research, blog writing, content quality checks and social media content preparation into one connected AI workflow with human approval checkpoints.",
    "includes": [
      "Complete content workflow orchestration",
      "Business and brand configuration",
      "Topic research and recommendations",
      "SEO-focused blog writing workflow",
      "Content quality review and improvement",
      "Social media content preparation",
      "Brand visual concepts and design briefs",
      "CMS-ready content preparation",
      "Human review and approval checkpoints",
      "Content organization in Google Drive"
    ]
  },
  {
    "id": "au-sales-automation",
    "type": "auto",
    "name": "AI sales automation",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold",
      "call-assistant"
    ],
    "tools": [
      "ElevenLabs",
      "Vobiz",
      "Meta WhatsApp",
      "CRM APIs"
    ],
    "description": "Handle customer enquiries and sales conversations with AI voice agents that make and receive calls, communicate with customers and connect conversation information to your lead management system.",
    "includes": [
      "AI-powered inbound calling",
      "AI-powered outbound sales calling",
      "Natural voice conversations",
      "Customer enquiry handling",
      "AI-powered WhatsApp conversations",
      "Call transcripts and conversation history",
      "CRM integration and call logging",
      "Centralized customer interaction management"
    ]
  },
  {
    "id": "tl-lead-inbox",
    "type": "tool",
    "name": "Lead inbox",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "leads-go-cold"
    ],
    "tools": [
      "XVOX Travel CRM",
      "Web Browser"
    ],
    "description": "Manage customer enquiries, track sales stages and access follow-up information from one centralized interface.",
    "includes": [
      "Centralized customer lead view",
      "Sales pipeline management",
      "Follow-up reminders",
      "Call and WhatsApp conversation history"
    ]
  },
  {
    "id": "tl-sales-dashboard",
    "type": "tool",
    "name": "Sales performance dashboard",
    "price": null,
    "unit": null,
    "priceStatus": "unpriced",
    "agent": "relay",
    "solutions": [
      "reporting"
    ],
    "tools": [
      "XVOX Travel CRM",
      "Excel",
      "CSV"
    ],
    "description": "Track sales activities, monitor team performance and understand how leads progress through your sales pipeline.",
    "includes": [
      "Sales team performance analytics",
      "Lead pipeline overview",
      "Lead progression insights",
      "Excel and CSV data exports"
    ]
  }
];
