// Dec 3, 2026 (owner): Xvox Studio links open the official site, https://xvoxstudio.com/ (STUDIO-1).
// Approved change (owner, Dec 4, 2026; HOME-1): the hero plan button has no arrow, and the "Get a team" card
// opens /about. Changed the same day (HOME-5): the card opens /build (Mission board).
// Approved change (owner, Dec 4, 2026; HOME-2): the "Safe AI Review" button in the Safe AI section opens /about and reads "About us".
// Approved change (owner, Dec 4, 2026; HOME-6): the "Trust and data" button in the Safe AI section reads
// "Marketplace" and opens /marketplace.
// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// Every text block of this page in order. fromData = the same text also lives in a data/ list.
// hidden + reason "placeholder" = not shown publicly (decision Nov 21, 2026); text kept for reference.
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.
// Approved change (owner, Dec 1, 2026): the services heading reads "Expert work, led by people."; the card
// label and "+{count} more" chip text are removed with the new card design.

// Approved change (owner, Dec 4, 2026; CLAUDE.md MARKET-1): the prototype's sample products are removed.

// Approved change (owner, Dec 11, 2026): homepage copy from the owner's content doc (hero, team intro, puzzle,
// solutions, two-choice cards, orchestration, process steps, services, comparison, Safe AI ticks, ways to buy and
// marketplace headings). Shared components get homepage-only entries in "interactive" below.

export const page = {
  "prototypeRoute": "#home",
  "route": "/",
  "sections": [
    {
      "index": 0,
      "id": "seq",
      "blocks": [
        {
          "tag": "h1",
          "text": "A smarter way to run your business."
        },
        {
          "tag": "p.sub",
          "text": "Intelligent AI solutions that simplify operations, strengthen customer experiences and help your business do more with less manual effort."
        },
        {
          "tag": "button.btn",
          "text": "Get your 2-minute AI plan"
        },
        {
          "tag": "a.btn",
          "text": "Book a call ↗",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "p.mani",
          "text": "Your team: researches, writes, gets you found, follows up, and checks it all before you approve."
        },
        {
          "tag": "button.fly2",
          "text": "Scout · Weekly brief"
        },
        {
          "tag": "button.fly2",
          "text": "Quill · A week of posts, drafted"
        },
        {
          "tag": "button.fly2",
          "text": "Beacon · Found in search and AI answers"
        },
        {
          "tag": "button.fly2",
          "text": "Relay · Replies to leads"
        },
        {
          "tag": "button.fly2",
          "text": "Sage · Checks every output first"
        }
      ]
    },
    {
      "index": 1,
      "id": "puz",
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "How the team works"
        },
        {
          "tag": "h2.big",
          "text": "Each agent is one piece of the puzzle."
        },
        {
          "tag": "p.lead",
          "text": "Alone, each one does a single job well. Keep scrolling."
        },
        {
          "tag": "a.pzp",
          "text": "Scout · Research",
          "href": "/how-it-works/agents/scout",
          "prototypeHref": "#agent-scout"
        },
        {
          "tag": "a.pzp",
          "text": "Quill · Content",
          "href": "/how-it-works/agents/quill",
          "prototypeHref": "#agent-quill"
        },
        {
          "tag": "a.pzp",
          "text": "Beacon · Search",
          "href": "/how-it-works/agents/beacon",
          "prototypeHref": "#agent-beacon"
        },
        {
          "tag": "a.pzp",
          "text": "Relay · Outreach",
          "href": "/how-it-works/agents/relay",
          "prototypeHref": "#agent-relay"
        },
        {
          "tag": "a.pzp",
          "text": "Sage · Safety",
          "href": "/how-it-works/agents/sage",
          "prototypeHref": "#agent-sage"
        },
        {
          "tag": "span",
          "text": "5 separate pieces"
        },
        {
          "tag": "span",
          "text": "Scroll to lock them together."
        },
        {
          "tag": "a.btn",
          "text": "How the team works ›",
          "href": "/how-it-works",
          "prototypeHref": "#how"
        }
      ]
    },
    {
      "index": 2,
      "blocks": [
        {
          "tag": "div.mq-l",
          "text": "Works inside the tools you already use"
        }
      ]
    },
    {
      "index": 3,
      "blocks": [
        {
          "tag": "span",
          "text": "HubSpot"
        },
        {
          "tag": "span",
          "text": "Gmail",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Slack",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Notion",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Zoho One",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "monday.com",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Google Workspace",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "QuickBooks"
        },
        {
          "tag": "span",
          "text": "Figma",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Webflow",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "n8n",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Zapier",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Claude",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "OpenAI",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "HubSpot"
        },
        {
          "tag": "span",
          "text": "Gmail",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Slack",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Notion",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Zoho One",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "monday.com",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Google Workspace",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "QuickBooks"
        },
        {
          "tag": "span",
          "text": "Figma",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Webflow",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "n8n",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Zapier",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "Claude",
          "fromData": true
        },
        {
          "tag": "span",
          "text": "OpenAI",
          "fromData": true
        }
      ]
    },
    {
      "index": 4,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "Our solutions"
        },
        {
          "tag": "h2.big",
          "text": "What’s slowing your business down?"
        },
        {
          "tag": "p.lead",
          "text": "Whether it’s leads, content, customer queries or everyday operations, there’s a smarter way to handle it."
        },
        {
          "tag": "a.icard",
          "text": "↗ 01 / Sales & Marketing Turn prospects into customers with smarter marketing and effortless follow-ups. Social content, search visibility, lead follow-up and proposals.",
          "href": "/solutions/growth",
          "prototypeHref": "#dept-growth"
        },
        {
          "tag": "h3",
          "text": "Turn prospects into customers with smarter marketing and effortless follow-ups.",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Social content, search visibility, lead follow-up and proposals.",
          "fromData": true
        },
        {
          "tag": "a.icard",
          "text": "↗ 02 / Customer Experience Deliver faster responses, better support and happier customers. Customer support, onboarding, progress updates and virtual try-on.",
          "href": "/solutions/cx",
          "prototypeHref": "#dept-cx"
        },
        {
          "tag": "h3",
          "text": "Deliver faster responses, better support and happier customers.",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Customer support, onboarding, progress updates and virtual try-on.",
          "fromData": true
        },
        {
          "tag": "a.icard",
          "text": "↗ 03 / Finance & Reporting Stay on top of your finances, simplify reporting and keep payments on track. Weekly reporting and invoice follow-up.",
          "href": "/solutions/bizops",
          "prototypeHref": "#dept-bizops"
        },
        {
          "tag": "h3",
          "text": "Stay on top of your finances, simplify reporting and keep payments on track.",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Weekly reporting and invoice follow-up.",
          "fromData": true
        },
        {
          "tag": "a.icard",
          "text": "↗ 04 / Operations & Admin Simplify daily operations, automate routine tasks and keep everything running smoothly. Data entry, tool integrations, phone calls and meeting notes.",
          "href": "/solutions/admin",
          "prototypeHref": "#dept-admin"
        },
        {
          "tag": "h3",
          "text": "Simplify daily operations, automate routine tasks and keep everything running smoothly.",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Data entry, tool integrations, phone calls and meeting notes.",
          "fromData": true
        },
        {
          "tag": "a.icard",
          "text": "↗ 05 / Design Operations Streamline creative workflows, speed up delivery and keep every project on track. Request intake, asset resizing and design QA.",
          "href": "/solutions/designops",
          "prototypeHref": "#dept-designops"
        },
        {
          "tag": "h3",
          "text": "Streamline creative workflows, speed up delivery and keep every project on track.",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Request intake, asset resizing and design QA.",
          "fromData": true
        },
        {
          "tag": "button.icard",
          "text": "→ 06 / Not sure what you need? Tell us what’s on your mind. Vox maps it to the right solution in about two minutes."
        },
        {
          "tag": "h3",
          "text": "Tell us what’s on your mind."
        },
        {
          "tag": "p.muted",
          "text": "Vox maps it to the right solution in about two minutes."
        }
      ]
    },
    {
      "index": 5,
      "blocks": [
        {
          "tag": "a.fcard",
          "text": "01 / Get a team “I need a team.” Bring together AI agents that work as one to handle entire business functions, from marketing to customer support. They work with your existing tools, while Sage checks the work and you stay in control. ↗",
          "href": "/build",
          "prototypeHref": "#solutions"
        },
        {
          "tag": "h3",
          "text": "“I need a team.”"
        },
        {
          "tag": "p.muted",
          "text": "Bring together AI agents that work as one to handle entire business functions, from marketing to customer support. They work with your existing tools, while Sage checks the work and you stay in control."
        },
        {
          "tag": "a.fcard",
          "text": "02 / Solve one thing “I just need something specific.” One tool. One task. One smarter way to get things done. Find what you need and put it to work. →",
          "href": "/marketplace",
          "prototypeHref": "#market"
        },
        {
          "tag": "h3",
          "text": "“I just need something specific.”"
        },
        {
          "tag": "p.muted",
          "text": "One tool. One task. One smarter way to get things done. Find what you need and put it to work."
        }
      ]
    },
    {
      "index": 6,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "See the team at work"
        },
        {
          "tag": "h2.big",
          "text": "See your AI team in action."
        },
        {
          "tag": "p.lead",
          "text": "Watch AI agents collaborate, handle real tasks and deliver results. Review their work, flag issues or reject a draft. You’re always in control."
        },
        {
          "tag": "button",
          "text": "Lead response",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Social content",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Customer support",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Proposals",
          "fromData": true
        },
        {
          "tag": "button.btn",
          "text": "Run it ▶"
        },
        {
          "tag": "label.orc-flag",
          "text": "Simulate a safety flag"
        },
        {
          "tag": "span.orc-st",
          "text": "Ready"
        },
        {
          "tag": "span.olb",
          "text": "Trigger"
        },
        {
          "tag": "b",
          "text": "New enquiry from your website form"
        },
        {
          "tag": "span.olb",
          "text": "Context it reads"
        },
        {
          "tag": "span.tool",
          "text": "HubSpot contact"
        },
        {
          "tag": "span.tool",
          "text": "Past emails"
        },
        {
          "tag": "span.olb",
          "text": "Orchestrator"
        },
        {
          "tag": "b",
          "text": "Plans the work and assigns agents"
        },
        {
          "tag": "p",
          "text": "Research the company, draft a reply, check it, get approval"
        },
        {
          "tag": "span.olb",
          "text": "Scout",
          "fromData": true
        },
        {
          "tag": "b",
          "text": "Researches Acme Ltd"
        },
        {
          "tag": "span.tool",
          "text": "Web search"
        },
        {
          "tag": "span.tool",
          "text": "LinkedIn",
          "fromData": true
        },
        {
          "tag": "span.olb",
          "text": "Relay",
          "fromData": true
        },
        {
          "tag": "b",
          "text": "Drafts a personal reply"
        },
        {
          "tag": "span.tool",
          "text": "Gmail",
          "fromData": true
        },
        {
          "tag": "span.tool",
          "text": "HubSpot"
        },
        {
          "tag": "span.olb",
          "text": "Safety checks · Sage"
        },
        {
          "tag": "li",
          "text": "Facts match sources"
        },
        {
          "tag": "li",
          "text": "On-brand tone"
        },
        {
          "tag": "li",
          "text": "No personal data exposed"
        },
        {
          "tag": "li",
          "text": "No unapproved promises"
        },
        {
          "tag": "span.olb",
          "text": "Human in the loop · Sales lead"
        },
        {
          "tag": "b",
          "text": "Send this reply to Acme Ltd?"
        },
        {
          "tag": "button.btn",
          "text": "Approve"
        },
        {
          "tag": "button.btn",
          "text": "Edit"
        },
        {
          "tag": "button.btn",
          "text": "Reject"
        },
        {
          "tag": "span.olb",
          "text": "Outcome"
        },
        {
          "tag": "b",
          "text": "Reply sent, logged in HubSpot"
        },
        {
          "tag": "span.olb",
          "text": "Shared memory"
        },
        {
          "tag": "span",
          "text": "Every agent reads and writes here: Company profile · Draft reply"
        },
        {
          "tag": "span.olb",
          "text": "Run log"
        },
        {
          "tag": "li.muted",
          "text": "Press “Run it” to watch the agents work."
        },
        {
          "tag": "span.muted",
          "text": "Inbound lead response"
        },
        {
          "tag": "a.btn",
          "text": "See this solution →",
          "href": "/solutions/leads-go-cold",
          "prototypeHref": "#solution-leads-go-cold"
        }
      ]
    },
    {
      "index": 7,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "How it works"
        },
        {
          "tag": "h2.big",
          "text": "Audit, build, live. Then we stay on."
        },
        {
          "tag": "h4",
          "text": "Audit"
        },
        {
          "tag": "p",
          "text": "We understand your existing workflows, tools and approval processes to identify where AI can make the biggest difference. Your audit fee goes towards the build."
        },
        {
          "tag": "h4",
          "text": "Build"
        },
        {
          "tag": "p",
          "text": "We build and integrate your AI agents into the tools you already use. Sage reviews their outputs, while you stay involved with regular weekly check-ins."
        },
        {
          "tag": "h4",
          "text": "Live"
        },
        {
          "tag": "p",
          "text": "Your AI team goes live with approvals and safeguards in place. We train your people to make the most of it."
        },
        {
          "tag": "h4",
          "text": "Support"
        },
        {
          "tag": "p",
          "text": "We continuously monitor your AI solutions, resolve issues and fine-tune performance. Every month, you’ll receive a progress report and a dedicated check-in."
        },
        {
          "tag": "a.btn",
          "text": "How it works in detail ↗",
          "href": "/how-it-works",
          "prototypeHref": "#how"
        }
      ]
    },
    {
      "index": 8,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "Services"
        },
        {
          "tag": "h2.big",
          "text": "Human expertise. Smarter execution."
        },
        {
          "tag": "p.lead",
          "text": "Our team combines creativity, technical expertise and strategic thinking to bring your ideas to life."
        },
        {
          "tag": "a.pil",
          "text": "Service Design & Product Research, UX, UI, websites, design systems and small tools people can actually use. AI-driven UX research UX, performance and accessibility audit Product and UX design UI and visual design +4 more Explore Design & Product →",
          "href": "/services/design",
          "prototypeHref": "#svc-design"
        },
        {
          "tag": "h3",
          "text": "Design & Product",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Research, UX, UI, websites, design systems and small tools people can actually use.",
          "fromData": true
        },
        {
          "tag": "a.pil",
          "text": "Service AI Automation Custom agents, AI workspace setup and orchestration across the AI tools you already pay for. Custom agents and workflows AI workspace setup Multi-tool AI orchestration Team enablement and training Explore AI Automation →",
          "href": "/services/ai",
          "prototypeHref": "#svc-ai"
        },
        {
          "tag": "h3",
          "text": "AI Automation",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Custom agents, AI workspace setup and orchestration across the AI tools you already pay for.",
          "fromData": true
        },
        {
          "tag": "a.pil",
          "text": "Service Brand & Marketing SEO and AEO, identity, launch assets and social creatives that stay on brand everywhere. SEO and AEO Brand identity Brand assets and guidelines Launch asset kits +2 more Explore Brand & Marketing →",
          "href": "/services/brand",
          "prototypeHref": "#svc-brand"
        },
        {
          "tag": "h3",
          "text": "Brand & Marketing",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "SEO and AEO, identity, launch assets and social creatives that stay on brand everywhere.",
          "fromData": true
        },
        {
          "tag": "a.pil",
          "text": "Service Safe AI Independent reviews of AI agents and vibe-coded apps, and the guardrails to keep them safe. Safe AI Review AI usage policy and guardrails Release-by-release reviews Explore Safe AI →",
          "href": "/services/safe",
          "prototypeHref": "#svc-safe"
        },
        {
          "tag": "h3",
          "text": "Safe AI",
          "fromData": true
        },
        {
          "tag": "p.muted",
          "text": "Independent reviews of AI agents and vibe-coded apps, and the guardrails to keep them safe.",
          "fromData": true
        },
        {
          "tag": "p.note",
          "text": "Video, film and production live at Xvox Studio ↗ , our sister company."
        },
        {
          "tag": "a",
          "text": "Xvox Studio ↗",
          "href": "https://xvoxstudio.com/",
          "prototypeHref": "#studio"
        }
      ]
    },
    {
      "index": 9,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "A different kind of week"
        },
        {
          "tag": "h2.big",
          "text": "Stop managing tasks. Start moving forward."
        },
        {
          "tag": "span.inum",
          "text": "Without Xvox Labs"
        },
        {
          "tag": "h3",
          "text": "Your team is always one step behind."
        },
        {
          "tag": "li",
          "text": "Too many manual tasks"
        },
        {
          "tag": "li",
          "text": "Leads slipping through the cracks"
        },
        {
          "tag": "li",
          "text": "Content stuck in the pipeline"
        },
        {
          "tag": "li",
          "text": "AI tools without clear oversight"
        },
        {
          "tag": "span.inum",
          "text": "With Xvox Labs"
        },
        {
          "tag": "h3",
          "text": "Your business runs a little smarter."
        },
        {
          "tag": "li",
          "text": "Everyday work gets automated"
        },
        {
          "tag": "li",
          "text": "Leads get timely attention"
        },
        {
          "tag": "li",
          "text": "Content keeps flowing"
        },
        {
          "tag": "li",
          "text": "Every AI action has the right checks"
        }
      ]
    },
    {
      "index": 10,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Safe AI, built in"
        },
        {
          "tag": "h2",
          "text": "Your data, your rules, your approval."
        },
        {
          "tag": "li",
          "text": "Sage checks facts, tone and data on every output"
        },
        {
          "tag": "li",
          "text": "A person approves what matters before it goes out"
        },
        {
          "tag": "li",
          "text": "Runs in your tools, your cloud or our managed setup: your choice"
        },
        {
          "tag": "li",
          "text": "Your data is not used to train models where providers allow us to switch it off"
        },
        {
          "tag": "a.btn",
          "text": "Marketplace ↗",
          "href": "/marketplace",
          "prototypeHref": "#trust"
        },
        {
          "tag": "a.btn",
          "text": "About us ↗",
          "href": "/about",
          "prototypeHref": "#service-safe-review"
        },
        {
          "tag": "b",
          "text": "Sage · check passed"
        },
        {
          "tag": "span",
          "text": "Facts verified · tone on brand · no personal data exposed"
        }
      ]
    },
    {
      "index": 11,
      "hidden": true,
      "reason": "proof section hidden until real samples are available",
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "Proof"
        },
        {
          "tag": "h2.big",
          "text": "See the work before you buy."
        },
        {
          "tag": "p.lead",
          "text": "Sample outputs from our agents and reviews. Case studies are added as clients approve them."
        },
        {
          "tag": "a.icard",
          "text": "Placeholder ↗ Lead research and outreach Sample research brief",
          "href": "/solutions/prospecting",
          "prototypeHref": "#solution-prospecting",
          "hidden": true,
          "reason": "placeholder proof card (proof section hidden until real samples exist)"
        },
        {
          "tag": "h3",
          "text": "Sample research brief"
        },
        {
          "tag": "a.icard",
          "text": "Placeholder ↗ Safe AI Review Sample Safe AI report",
          "href": "/services/safe#safe-review",
          "prototypeHref": "#service-safe-review",
          "hidden": true,
          "reason": "placeholder proof card (proof section hidden until real samples exist)"
        },
        {
          "tag": "h3",
          "text": "Sample Safe AI report"
        },
        {
          "tag": "a.icard",
          "text": "Placeholder ↗ Marketplace Sample blueprint preview",
          "href": "/marketplace",
          "prototypeHref": "#market",
          "hidden": true,
          "reason": "placeholder proof card (proof section hidden until real samples exist)"
        },
        {
          "tag": "h3",
          "text": "Sample blueprint preview"
        }
      ]
    },
    {
      "index": 12,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "Ways to buy"
        },
        {
          "tag": "h2.big",
          "text": "Your AI journey starts here."
        },
        {
          "tag": "span.ln",
          "text": "Step 0"
        },
        {
          "tag": "h4",
          "text": "Free AI plan",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Vox maps your problem in about two minutes.",
          "fromData": true
        },
        {
          "tag": "div.lp",
          "text": "Free",
          "fromData": true
        },
        {
          "tag": "button.btn",
          "text": "Get your AI plan →"
        },
        {
          "tag": "span.ln",
          "text": "Step 1"
        },
        {
          "tag": "h4",
          "text": "Paid audit",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Mapping your process, tools and approvals. Credited to the build.",
          "fromData": true
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "a.btn",
          "text": "Book an audit →",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "span.ln",
          "text": "Step 2"
        },
        {
          "tag": "h4",
          "text": "Download",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Take the blueprint. You run it.",
          "fromData": true
        },
        {
          "tag": "div.lp",
          "text": "$1,500",
          "fromData": true
        },
        {
          "tag": "a.btn",
          "text": "Browse blueprints →",
          "href": "/marketplace",
          "prototypeHref": "#market"
        },
        {
          "tag": "span.ln",
          "text": "Step 3"
        },
        {
          "tag": "h4",
          "text": "Implement",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "We build it inside your tools or cloud.",
          "fromData": true
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "a.btn",
          "text": "Book a call →",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "span.ln",
          "text": "Step 4"
        },
        {
          "tag": "h4",
          "text": "Hire",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "We host, run and maintain it for you.",
          "fromData": true
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "small",
          "text": "/ month"
        },
        {
          "tag": "a.btn",
          "text": "Book a call →",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "span.ln",
          "text": "Step 5"
        },
        {
          "tag": "h4",
          "text": "Custom",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "More agents, your rules, built around you.",
          "fromData": true
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "a.btn",
          "text": "Book a call →",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "p.note",
          "text": "Download means you run it. Hire means we run it. Prices marked “to set” are decided by the team before launch. See pricing →"
        },
        {
          "tag": "a",
          "text": "See pricing →",
          "href": "/pricing",
          "prototypeHref": "#pricing"
        }
      ]
    },
    {
      "index": 13,
      "blocks": [
        {
          "tag": "span.eb2",
          "text": "Marketplace"
        },
        {
          "tag": "h2.big",
          "text": "Or choose a ready-to-use solution."
        },
        {
          "tag": "p.lead",
          "text": "Blueprints, Claude skills, automation packs and micro tools."
        },
        {
          "tag": "button",
          "text": "Featured"
        },
        {
          "tag": "button",
          "text": "Blueprints"
        },
        {
          "tag": "button",
          "text": "Claude skills"
        },
        {
          "tag": "button",
          "text": "Automation packs"
        },
        {
          "tag": "button",
          "text": "Micro tools"
        },
        {
          "tag": "button",
          "text": "Templates"
        },
        {
          "tag": "span.chip",
          "text": "Sample catalogue"
        },
        {
          "tag": "div.note",
          "text": "Sample catalogue Placeholder items for the prototype.",
          "hidden": true,
          "reason": "placeholder"
        },
        {
          "tag": "a.btn",
          "text": "Open the marketplace ↗",
          "href": "/marketplace",
          "prototypeHref": "#market"
        }
      ]
    },
    {
      "index": 14,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "FAQ"
        },
        {
          "tag": "h2.big",
          "text": "Questions technical buyers ask."
        },
        {
          "tag": "p.lead",
          "text": "Still unsure? Vox answers questions too."
        },
        {
          "tag": "button.btn",
          "text": "Ask Vox →"
        },
        {
          "tag": "button",
          "text": "Which AI models do you use?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Claude, GPT, Gemini, Grok or open-weight models. We pick per job, you can choose, and agents are not tied to one provider.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Where does my data run?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Download: wherever you deploy it. Implement: inside your own tools or cloud. Hire: in our managed setup. The Trust page has the details.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Is a person always in control?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Yes. Every solution has a human approval step, and Sage checks outputs before they reach you.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Who owns what you build?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "With Download and Implement, you own it. With Hire, we run it for you, and you can move to Implement later.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "What if something breaks?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Hire includes monitoring and fixes. Implement includes a handover and an optional care plan.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "What will it cost to run each month?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "Model and tool costs depend on volume. We estimate them in the paid audit, before you commit to a build.",
          "fromData": true
        },
        {
          "tag": "button",
          "text": "Will you always use AI?",
          "fromData": true
        },
        {
          "tag": "p",
          "text": "No. When plain automation between your tools is enough, we say so, and several marketplace packs use no AI at all.",
          "fromData": true
        }
      ]
    },
    {
      "index": 15,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Contact"
        },
        {
          "tag": "h2.big",
          "text": "Tell us what you are fixing."
        },
        {
          "tag": "p.lead",
          "text": "A short note is enough. Prefer to talk it through? Vox asks the right questions for you."
        },
        {
          "tag": "small",
          "text": "You",
          "hidden": true
        },
        {
          "tag": "div.bubble",
          "text": "You Our leads go cold and nobody posts on social…",
          "hidden": true
        },
        {
          "tag": "small",
          "text": "Xvox Labs team",
          "hidden": true
        },
        {
          "tag": "div.bubble",
          "text": "Xvox Labs team Thanks. We will reply with next steps and a time to talk.",
          "hidden": true
        },
        {
          "tag": "b",
          "text": "",
          "hidden": true
        },
        {
          "tag": "span",
          "text": "",
          "hidden": true
        },
        {
          "tag": "b",
          "text": "30 min"
        },
        {
          "tag": "span",
          "text": "Discovery call"
        },
        {
          "tag": "button.btn",
          "text": "Ask Vox instead →"
        },
        {
          "tag": "h3",
          "text": "Start a project"
        },
        {
          "tag": "label",
          "text": "Name"
        },
        {
          "tag": "label",
          "text": "Work email"
        },
        {
          "tag": "label",
          "text": "Company"
        },
        {
          "tag": "label",
          "text": "Interested in (optional)"
        },
        {
          "tag": "option",
          "text": "Not sure yet",
          "field": "interest"
        },
        {
          "tag": "option",
          "text": "Sales & Marketing",
          "field": "interest",
          "group": "solutions",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Customer Experience",
          "field": "interest",
          "group": "solutions",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Finance & Reporting",
          "field": "interest",
          "group": "solutions",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Operations & Admin",
          "field": "interest",
          "group": "solutions",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Design Operations",
          "field": "interest",
          "group": "solutions",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Design & Product",
          "field": "interest",
          "group": "services",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "AI Automation",
          "field": "interest",
          "group": "services",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Brand & Marketing",
          "field": "interest",
          "group": "services",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Safe AI",
          "field": "interest",
          "group": "services",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Paid audit",
          "field": "interest",
          "group": "other",
          "fromData": true
        },
        {
          "tag": "option",
          "text": "Marketplace item",
          "field": "interest",
          "group": "other"
        },
        {
          "tag": "label",
          "text": "Budget (optional)"
        },
        {
          "tag": "option",
          "text": "Not sure yet",
          "field": "budget"
        },
        // Visitor budget ranges approved for this field only (Nov 24, 2026).
        {
          "tag": "option",
          "text": "Under $5,000",
          "field": "budget"
        },
        {
          "tag": "option",
          "text": "$5,000 to $15,000",
          "field": "budget"
        },
        {
          "tag": "option",
          "text": "$15,000 to $40,000",
          "field": "budget"
        },
        {
          "tag": "option",
          "text": "$40,000 to $100,000",
          "field": "budget"
        },
        {
          "tag": "option",
          "text": "$100,000 and up",
          "field": "budget"
        },
        {
          "tag": "label",
          "text": "Start (optional)"
        },
        {
          "tag": "option",
          "text": "As soon as possible",
          "field": "start"
        },
        {
          "tag": "option",
          "text": "Within a month",
          "field": "start"
        },
        {
          "tag": "option",
          "text": "In one to three months",
          "field": "start"
        },
        {
          "tag": "option",
          "text": "Later this year",
          "field": "start"
        },
        {
          "tag": "label",
          "text": "Tools you use (optional)"
        },
        {
          "tag": "label",
          "text": "What are you trying to fix?"
        },
        {
          "tag": "button.btn",
          "text": "Request a call →"
        },
        {
          "tag": "p",
          "text": "A person reads every request and replies. No newsletter.",
          "approvedText": "Demo mode: this form doesn't send or store anything yet.",
          "decision": "K3 (Nov 21, 2026)"
        },
        {
          "tag": "input[placeholder]",
          "text": "e.g. HubSpot, Gmail, Notion, Slack"
        }
      ]
    },
    {
      "index": 16,
      "blocks": [
        {
          "tag": "h2",
          "text": "Start with a two-minute plan."
        },
        {
          "tag": "p.lead",
          "text": "Tell Vox what is slowing you down. You get a plan, and a person from our team follows up.",
          "approvedText": "Tell Vox what is slowing you down. You get a plan.",
          "decision": "K4 (Nov 21, 2026): no follow-up promise while nothing is sent or stored; prototype text kept above"
        },
        {
          "tag": "button.btn",
          "text": "Get your AI plan →"
        },
        {
          "tag": "a.btn",
          "text": "Book a call ↗",
          "href": "/book",
          "prototypeHref": "#book"
        }
      ]
    }
  ]
};

// Text and settings the prototype builds while the homepage runs (puzUpdate, drawFeat, ladderHTML).
// Extracted verbatim (Phase 4, step 1). {done} = number of locked pieces.
export const interactive = {
  "puzzle": {
    "heading": "Meet the team that makes work happen.",
    "headingSolved": "Together, they solve the whole problem.",
    "lead": "Five AI specialists. One connected team. Each agent brings a different skill, working together to get things done while you stay in control.",
    "leadSolved": "Research, content, search, follow-up and safety, locked into one flow, with a person in charge.",
    "chip": "5 separate pieces",
    "chipProgress": "{done} of 5 locked",
    "chipSolved": "Locked together",
    "hint": "Scroll to lock them together.",
    "hintSolved": "One team, one shared brief."
  },
  // Homepage team sentence: the wording replaces the prototype sentence kept in the p.mani block (owner,
  // Dec 1, 2026). The phrases surround the five agent slots, in order: slot i (Scout, Quill, Beacon,
  // Relay, Sage) sits before phrase i + 1.
  // Hero heading: the first line when the heading has no comma to break at (owner, Dec 11, 2026).
  "heroLine1": "A smarter way",
  "heroSentence": ["Your AI team", "researches,", "writes content,", "handles SEO,", "follows up, and", "checks it all before you approve."],
  // Marketplace "Featured" tab: the prototype's fixed list, in order. Type tabs show the first 8 of that type.
  "featuredItems": ["bp-lead-management", "sk-lead-qualifier", "au-lead-router", "tl-lead-inbox", "bp-blog-content", "sk-seo-blog-writer", "au-blog-automation", "tl-sales-dashboard"],
  // Saved topic for /book: "About" set by the homepage ladder buttons ("Home page|{step title}").
  "ladderAbout": "Home page",
  // Lead under the "Ways to buy" heading (owner's designs, Dec 1, 2026).
  "ladderLead": "Explore different ways to bring AI into your business. Start with a simple plan, build your own solution or let our team handle everything.",
  // Homepage-only "Ways to buy" cards (owner's content doc, Dec 11, 2026). Pricing and the department pages keep
  // data/pricing.js; these entries replace only the listed fields of the same six steps, in order. "topic" is the
  // booking topic saved by the card (the name without its number).
  "ladderSteps": [
    { "title": "01. AI Plan", "topic": "AI Plan", "headline": "Know where to start.", "text": "Tell Vox about your business challenges and get a personalised AI plan in just two minutes." },
    { "title": "02. AI Audit", "topic": "AI Audit", "badge": "Paid service", "headline": "Get a clearer picture.", "text": "We assess your workflows, tools and approval processes to identify where AI can make the biggest difference. Your audit fee goes towards the build." },
    { "title": "03. Download", "topic": "Download", "group": "Do it yourself", "headline": "Get the tools. Take the lead.", "text": "Explore ready-to-use AI blueprints, skills and automations. Download what you need and put it to work yourself." },
    { "title": "04. Implementation", "topic": "Implementation", "group": "Build with us", "headline": "We’ll build it. You run it.", "text": "We design and implement your AI solutions inside your existing tools or cloud environment. Your team takes it from there." },
    { "title": "05. Managed AI", "topic": "Managed AI", "group": "Fully managed", "headline": "Let us handle the heavy lifting.", "text": "We host, manage, monitor and maintain your AI agents so your team can focus on running the business." },
    { "title": "06. Custom Build", "topic": "Custom Build", "group": "Custom solutions", "headline": "Built around the way you work.", "text": "Need something more specific? We create tailored AI teams, workflows and integrations to match your business needs." }
  ],
  // Homepage-only Safe AI ticks: a bold lead-in and the rest of the sentence. Trust and How it works keep the li blocks.
  "safeTicks": [
    ["Every output gets checked.", "Sage reviews facts, tone and data before anything reaches you."],
    ["You make the final call.", "Important actions and outputs require human approval before they’re shared."],
    ["Your setup, your choice.", "Run AI in your existing tools, your own cloud or our managed environment."],
    ["Your data stays yours.", "We don’t use your data to train AI models where provider controls allow us to disable it."]
  ],
  // Service-area cards (prototype pillarCard): chip label, overflow chip and footer link.
  "serviceCard": { "explore": "Explore {name}" },
  // How it works illustration (owner's design, Dec 1, 2026).
  "howSteps": { "toggleLabel": "Approvals on", "toggleOffLabel": "Approvals off" },
  // Image alt text from the prototype homepage (forkSection). Other homepage images use alt="".
  "imageAlt": {
    "forkTeam": "The Xvox agents working together around one table"
  }
};
