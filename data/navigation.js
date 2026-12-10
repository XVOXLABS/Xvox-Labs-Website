// Dec 10, 2026 (owner, SERVICE-PAGES-1): the Services menu links each service to its own page, /services/{area}/{id}.
// Dec 10, 2026 (owner): "Case Studies" (/case-studies) added to the navbar and the mobile menu after Marketplace.
// Dec 3, 2026 (owner): Xvox Studio links open the official site, https://xvoxstudio.com/ (STUDIO-1).
// Dec 4, 2026 (owner, LEGAL-1): the footer link "Privacy and terms" is now "Privacy Policy" and "Terms & Conditions".
// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// Text blocks in prototype order. href = new route; prototypeHref = original hash link.
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.

export const header = [
  {
    "tag": "a.logo",
    "text": "X xvox labs",
    "href": "/",
    "prototypeHref": "#home"
  },
  {
    "tag": "button.nl",
    "text": "Solutions ▾"
  },
  {
    "tag": "button.nl",
    "text": "Services ▾"
  },
  {
    "tag": "a.nl",
    "text": "How it works",
    "href": "/how-it-works",
    "prototypeHref": "#how"
  },
  {
    "tag": "a.nl",
    "text": "Marketplace",
    "href": "/marketplace",
    "prototypeHref": "#market"
  },
  {
    "tag": "a.nl",
    "text": "Case Studies",
    "href": "/case-studies"
  },
  {
    "tag": "a.nl",
    "text": "Pricing",
    "href": "/pricing",
    "prototypeHref": "#pricing"
  },
  {
    "tag": "a.nl",
    "text": "About",
    "href": "/about",
    "prototypeHref": "#about"
  },
  {
    "tag": "button.cartbtn",
    "text": "Cart 0"
  },
  {
    "tag": "button.btn",
    "text": "Get your AI plan"
  },
  {
    "tag": "a.btn",
    "text": "Book a call",
    "href": "/book",
    "prototypeHref": "#book"
  },
  {
    "tag": "button.pill",
    "text": "Menu0%"
  }
];

export const solutionsMenu = [
  {
    "tag": "a.mg-h",
    "text": "Sales & Marketing",
    "href": "/solutions/growth",
    "prototypeHref": "#dept-growth"
  },
  {
    "tag": "a",
    "text": "Social media contentPlan, write and schedule a week of posts in your brand voice.",
    "href": "/solutions/consistent-posting",
    "prototypeHref": "#solution-consistent-posting"
  },
  {
    "tag": "a",
    "text": "SEO and AI search visibilityGet found on Google and in ChatGPT, Perplexity and Gemini answers.",
    "href": "/solutions/found-online",
    "prototypeHref": "#solution-found-online"
  },
  {
    "tag": "a",
    "text": "Inbound lead responseReply to every new lead, day or night.",
    "href": "/solutions/leads-go-cold",
    "prototypeHref": "#solution-leads-go-cold"
  },
  {
    "tag": "a",
    "text": "Lead research and outreachFind companies like your best clients and start the conversation.",
    "href": "/solutions/prospecting",
    "prototypeHref": "#solution-prospecting"
  },
  {
    "tag": "a",
    "text": "Short-form videoTurn long videos into ready-to-post clips with captions.",
    "href": "/solutions/video-content",
    "prototypeHref": "#solution-video-content"
  },
  {
    "tag": "a",
    "text": "Proposals and quotesTurn a sales call into a ready-to-send proposal.",
    "href": "/solutions/proposals",
    "prototypeHref": "#solution-proposals"
  },
  {
    "tag": "a.mg-h",
    "text": "Customer Experience",
    "href": "/solutions/cx",
    "prototypeHref": "#dept-cx"
  },
  {
    "tag": "a",
    "text": "AI chat and voice supportAnswer common questions. A person handles the rest.",
    "href": "/solutions/slow-replies",
    "prototypeHref": "#solution-slow-replies"
  },
  {
    "tag": "a",
    "text": "Client onboardingCollect forms, contracts and setup details automatically.",
    "href": "/solutions/manual-onboarding",
    "prototypeHref": "#solution-manual-onboarding"
  },
  {
    "tag": "a",
    "text": "Client progress updatesSend clients a clear weekly update without writing it yourself.",
    "href": "/solutions/client-updates",
    "prototypeHref": "#solution-client-updates"
  },
  {
    "tag": "a",
    "text": "Virtual try-onLet shoppers see a product on themselves before they buy.",
    "href": "/solutions/virtual-try-on",
    "draft": true
  },
  {
    "tag": "a.mg-h",
    "text": "Finance & Reporting",
    "href": "/solutions/bizops",
    "prototypeHref": "#dept-bizops"
  },
  {
    "tag": "a",
    "text": "Reporting and dashboardsGet your key numbers every Monday, pulled from your tools.",
    "href": "/solutions/reporting",
    "prototypeHref": "#solution-reporting"
  },
  {
    "tag": "a",
    "text": "Invoice remindersFollow up on unpaid invoices automatically and politely.",
    "href": "/solutions/invoice-chase",
    "prototypeHref": "#solution-invoice-chase"
  },
  {
    "tag": "a.mg-h",
    "text": "Operations & Admin",
    "href": "/solutions/admin",
    "prototypeHref": "#dept-admin"
  },
  {
    "tag": "a",
    "text": "Admin and data entryStop copying data between tools and chasing routine tasks.",
    "href": "/solutions/admin-overload",
    "prototypeHref": "#solution-admin-overload"
  },
  {
    "tag": "a",
    "text": "Tool integrationsConnect your CRM, billing and project tools so data stays in sync.",
    "href": "/solutions/tools-dont-talk",
    "prototypeHref": "#solution-tools-dont-talk"
  },
  {
    "tag": "a",
    "text": "Automated phone callsCall customers automatically about bookings, delays and renewals.",
    "href": "/solutions/call-assistant",
    "prototypeHref": "#solution-call-assistant"
  },
  {
    "tag": "a",
    "text": "Meeting notes and follow-upsGet notes, action items and follow-ups after every meeting.",
    "href": "/solutions/meeting-notes",
    "prototypeHref": "#solution-meeting-notes"
  },
  {
    "tag": "a.mg-h",
    "text": "Design Operations",
    "href": "/solutions/designops",
    "prototypeHref": "#dept-designops"
  },
  {
    "tag": "a",
    "text": "Design request intakeEvery design request arrives with a brief, assets and a deadline.",
    "href": "/solutions/design-intake",
    "prototypeHref": "#solution-design-intake"
  },
  {
    "tag": "a",
    "text": "Asset resizing and variantsCreate every size and format from one approved design.",
    "href": "/solutions/asset-variants",
    "prototypeHref": "#solution-asset-variants"
  },
  {
    "tag": "a",
    "text": "Design QA and handoffCheck specs and accessibility before designs reach developers.",
    "href": "/solutions/design-qa",
    "prototypeHref": "#solution-design-qa"
  },
  {
    "tag": "button.linkbtn",
    "text": "Not sure? Get your AI plan in 2 minutes →"
  },
  {
    "tag": "a",
    "text": "All solutions →",
    "href": "/solutions",
    "prototypeHref": "#solutions"
  }
];

export const servicesMenu = [
  {
    "tag": "a.mg-h",
    "text": "Design & Product",
    "href": "/services/design",
    "prototypeHref": "#svc-design"
  },
  {
    "tag": "a",
    "text": "AI-driven UX research",
    "href": "/services/design/ux-research",
    "prototypeHref": "#service-ux-research"
  },
  {
    "tag": "a",
    "text": "UX, performance and accessibility audit",
    "href": "/services/design/ux-audit",
    "prototypeHref": "#service-ux-audit"
  },
  {
    "tag": "a",
    "text": "Product and UX design",
    "href": "/services/design/product-design",
    "prototypeHref": "#service-product-design"
  },
  {
    "tag": "a",
    "text": "UI and visual design",
    "href": "/services/design/ui-design",
    "prototypeHref": "#service-ui-design"
  },
  {
    "tag": "a",
    "text": "Website design and build",
    "href": "/services/design/web",
    "prototypeHref": "#service-web"
  },
  {
    "tag": "a",
    "text": "Design systems and DesignOps",
    "href": "/services/design/design-system",
    "prototypeHref": "#service-design-system"
  },
  {
    "tag": "a",
    "text": "Nano tools and MVPs",
    "href": "/services/design/nano-tools",
    "prototypeHref": "#service-nano-tools"
  },
  {
    "tag": "a",
    "text": "White-label support for agencies",
    "href": "/services/design/white-label",
    "prototypeHref": "#service-white-label"
  },
  {
    "tag": "a.mg-h",
    "text": "AI Automation",
    "href": "/services/ai",
    "prototypeHref": "#svc-ai"
  },
  {
    "tag": "a",
    "text": "Custom agents and workflows",
    "href": "/services/ai/custom-agents",
    "prototypeHref": "#service-custom-agents"
  },
  {
    "tag": "a",
    "text": "AI workspace setup",
    "href": "/services/ai/ai-setup",
    "prototypeHref": "#service-ai-setup"
  },
  {
    "tag": "a",
    "text": "Multi-tool AI orchestration",
    "href": "/services/ai/orchestration",
    "prototypeHref": "#service-orchestration"
  },
  {
    "tag": "a",
    "text": "Team enablement and training",
    "href": "/services/ai/training",
    "prototypeHref": "#service-training"
  },
  {
    "tag": "a.mg-h",
    "text": "Brand & Marketing",
    "href": "/services/brand",
    "prototypeHref": "#svc-brand"
  },
  {
    "tag": "a",
    "text": "SEO and AEO",
    "href": "/services/brand/seo-aeo",
    "prototypeHref": "#service-seo-aeo"
  },
  {
    "tag": "a",
    "text": "Brand identity",
    "href": "/services/brand/brand-identity",
    "prototypeHref": "#service-brand-identity"
  },
  {
    "tag": "a",
    "text": "Brand assets and guidelines",
    "href": "/services/brand/brand-assets",
    "prototypeHref": "#service-brand-assets"
  },
  {
    "tag": "a",
    "text": "Launch asset kits",
    "href": "/services/brand/launch-kit",
    "prototypeHref": "#service-launch-kit"
  },
  {
    "tag": "a",
    "text": "Social media creatives",
    "href": "/services/brand/social-creatives",
    "prototypeHref": "#service-social-creatives"
  },
  {
    "tag": "a",
    "text": "Content systems",
    "href": "/services/brand/content-systems",
    "prototypeHref": "#service-content-systems"
  },
  {
    "tag": "a.mg-h",
    "text": "Safe AI",
    "href": "/services/safe",
    "prototypeHref": "#svc-safe"
  },
  {
    "tag": "a",
    "text": "Safe AI Review",
    "href": "/services/safe/safe-review",
    "prototypeHref": "#service-safe-review"
  },
  {
    "tag": "a",
    "text": "AI usage policy and guardrails",
    "href": "/services/safe/ai-policy",
    "prototypeHref": "#service-ai-policy"
  },
  {
    "tag": "a",
    "text": "Release-by-release reviews",
    "href": "/services/safe/release-reviews",
    "prototypeHref": "#service-release-reviews"
  },
  {
    "tag": "a",
    "text": "Free self-check Ten questions, instant score",
    "href": "/safe-ai/self-check",
    "prototypeHref": "#selfcheck"
  },
  {
    "tag": "a",
    "text": "Video, film and production → Xvox Studio ↗",
    "href": "https://xvoxstudio.com/",
    "prototypeHref": "#studio"
  },
  {
    "tag": "a",
    "text": "All services →",
    "href": "/services",
    "prototypeHref": "#services"
  }
];

export const mobileMenu = [
  {
    "tag": "h5",
    "text": "Solutions"
  },
  {
    "tag": "a",
    "text": "All solutions",
    "href": "/solutions",
    "prototypeHref": "#solutions"
  },
  {
    "tag": "a",
    "text": "Sales & Marketing",
    "href": "/solutions/growth",
    "prototypeHref": "#dept-growth"
  },
  {
    "tag": "a",
    "text": "Customer Experience",
    "href": "/solutions/cx",
    "prototypeHref": "#dept-cx"
  },
  {
    "tag": "a",
    "text": "Finance & Reporting",
    "href": "/solutions/bizops",
    "prototypeHref": "#dept-bizops"
  },
  {
    "tag": "a",
    "text": "Operations & Admin",
    "href": "/solutions/admin",
    "prototypeHref": "#dept-admin"
  },
  {
    "tag": "a",
    "text": "Design Operations",
    "href": "/solutions/designops",
    "prototypeHref": "#dept-designops"
  },
  {
    "tag": "h5",
    "text": "Services"
  },
  {
    "tag": "a",
    "text": "All services",
    "href": "/services",
    "prototypeHref": "#services"
  },
  {
    "tag": "a",
    "text": "Design & Product",
    "href": "/services/design",
    "prototypeHref": "#svc-design"
  },
  {
    "tag": "a",
    "text": "AI Automation",
    "href": "/services/ai",
    "prototypeHref": "#svc-ai"
  },
  {
    "tag": "a",
    "text": "Brand & Marketing",
    "href": "/services/brand",
    "prototypeHref": "#svc-brand"
  },
  {
    "tag": "a",
    "text": "Safe AI",
    "href": "/services/safe",
    "prototypeHref": "#svc-safe"
  },
  {
    "tag": "a",
    "text": "Xvox Studio ↗",
    "href": "https://xvoxstudio.com/",
    "prototypeHref": "#studio"
  },
  {
    "tag": "h5",
    "text": "Explore"
  },
  {
    "tag": "a",
    "text": "How it works",
    "href": "/how-it-works",
    "prototypeHref": "#how"
  },
  {
    "tag": "a",
    "text": "Marketplace",
    "href": "/marketplace",
    "prototypeHref": "#market"
  },
  {
    "tag": "a",
    "text": "Case Studies",
    "href": "/case-studies"
  },
  {
    "tag": "a",
    "text": "Pricing",
    "href": "/pricing",
    "prototypeHref": "#pricing"
  },
  {
    "tag": "a",
    "text": "About",
    "href": "/about",
    "prototypeHref": "#about"
  },
  {
    "tag": "a",
    "text": "Trust and data",
    "href": "/trust",
    "prototypeHref": "#trust"
  },
  {
    "tag": "h5",
    "text": "Get started"
  },
  {
    "tag": "a",
    "text": "Get your AI plan",
    "href": "#vox",
    "prototypeHref": "#guide"
  },
  {
    "tag": "a",
    "text": "Book a call",
    "href": "/book",
    "prototypeHref": "#book"
  },
  {
    "tag": "a",
    "text": "Safe AI self-check",
    "href": "/safe-ai/self-check",
    "prototypeHref": "#selfcheck"
  }
];

export const footer = [
  {
    "tag": "a.logo",
    "text": "X xvox labs",
    "href": "/",
    "prototypeHref": "#home"
  },
  {
    "tag": "p.muted",
    "text": "AI solutions, expert services and ready-made tools for small and mid-sized businesses. A person approves what matters."
  },
  {
    "tag": "button.btn",
    "text": "Get your AI plan →"
  },
  {
    "tag": "a.btn",
    "text": "Book a call",
    "href": "/book",
    "prototypeHref": "#book"
  },
  {
    "tag": "h5",
    "text": "Solutions"
  },
  {
    "tag": "a",
    "text": "Sales & Marketing",
    "href": "/solutions/growth",
    "prototypeHref": "#dept-growth"
  },
  {
    "tag": "a",
    "text": "Customer Experience",
    "href": "/solutions/cx",
    "prototypeHref": "#dept-cx"
  },
  {
    "tag": "a",
    "text": "Finance & Reporting",
    "href": "/solutions/bizops",
    "prototypeHref": "#dept-bizops"
  },
  {
    "tag": "a",
    "text": "Operations & Admin",
    "href": "/solutions/admin",
    "prototypeHref": "#dept-admin"
  },
  {
    "tag": "a",
    "text": "Design Operations",
    "href": "/solutions/designops",
    "prototypeHref": "#dept-designops"
  },
  {
    "tag": "h5",
    "text": "Services"
  },
  {
    "tag": "a",
    "text": "Design & Product",
    "href": "/services/design",
    "prototypeHref": "#svc-design"
  },
  {
    "tag": "a",
    "text": "AI Automation",
    "href": "/services/ai",
    "prototypeHref": "#svc-ai"
  },
  {
    "tag": "a",
    "text": "Brand & Marketing",
    "href": "/services/brand",
    "prototypeHref": "#svc-brand"
  },
  {
    "tag": "a",
    "text": "Safe AI",
    "href": "/services/safe",
    "prototypeHref": "#svc-safe"
  },
  {
    "tag": "a",
    "text": "Xvox Studio ↗",
    "href": "https://xvoxstudio.com/",
    "prototypeHref": "#studio"
  },
  {
    "tag": "h5",
    "text": "Explore"
  },
  {
    "tag": "a",
    "text": "How it works",
    "href": "/how-it-works",
    "prototypeHref": "#how"
  },
  {
    "tag": "a",
    "text": "Marketplace",
    "href": "/marketplace",
    "prototypeHref": "#market"
  },
  {
    "tag": "a",
    "text": "Pricing",
    "href": "/pricing",
    "prototypeHref": "#pricing"
  },
  {
    "tag": "a",
    "text": "Safe AI self-check",
    "href": "/safe-ai/self-check",
    "prototypeHref": "#selfcheck"
  },
  {
    "tag": "a",
    "text": "Ask Vox",
    "href": "#vox",
    "prototypeHref": "#guide"
  },
  {
    "tag": "h5",
    "text": "Company"
  },
  {
    "tag": "a",
    "text": "About",
    "href": "/about",
    "prototypeHref": "#about"
  },
  {
    "tag": "a",
    "text": "Careers",
    "href": "/careers",
    "prototypeHref": "#careers"
  },
  {
    "tag": "a",
    "text": "Blog",
    "href": "/blog",
    "prototypeHref": "#blog"
  },
  // Footer only, not in the navbar (owner, Dec 8, 2026).
  {
    "tag": "a",
    "text": "Case Studies",
    "href": "/case-studies"
  },
  {
    "tag": "a",
    "text": "Trust and data",
    "href": "/trust",
    "prototypeHref": "#trust"
  },
  {
    "tag": "a",
    "text": "Privacy Policy",
    "href": "/privacy",
    "prototypeHref": "#privacy"
  },
  {
    "tag": "a",
    "text": "Terms & Conditions",
    "href": "/terms"
  },
  {
    "tag": "span",
    "text": "© 2026 Xvox Labs. Prototype v5 for the team.",
    "display": "© 2026 Xvox Labs.",
    "reason": "internal prototype note removed from public display"
  },
  {
    "tag": "span",
    "text": "Prices marked “to set”, logos and case studies are placeholders.",
    "hidden": true,
    "reason": "placeholder"
  }
];
