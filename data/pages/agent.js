// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// template: text identical on every page of this type.
// computedText: per-page text built by the prototype from data (e.g. counts, names in sentences);
// kept verbatim so templates can be rebuilt and checked against it.
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.

// Approved change (owner, Dec 4, 2026; CLAUDE.md MARKET-1): the prototype's sample products are removed.

export const template = {
  "prototypeRoutes": [
    "#agent-scout",
    "#agent-quill",
    "#agent-beacon",
    "#agent-relay",
    "#agent-sage",
    "#agent-reel"
  ],
  "sections": [
    {
      "index": 0,
      "blocks": [
        {
          "tag": "a.chip",
          "text": "← How it works",
          "href": "/how-it-works",
          "prototypeHref": "#how"
        }
      ]
    },
    {
      "index": 1,
      "blocks": [
        {
          "tag": "h5",
          "text": "Works with"
        }
      ]
    },
    {
      "index": 2,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Persona"
        },
        {
          "tag": "h4",
          "text": "Personality"
        },
        {
          "tag": "h4",
          "text": "Best for"
        },
        {
          "tag": "h4",
          "text": "Never does"
        },
        {
          "tag": "h4",
          "text": "Human checkpoint"
        }
      ]
    },
    {
      "index": 3,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Skills, jobs and systems"
        },
        {
          "tag": "h4",
          "text": "Skills"
        },
        {
          "tag": "h4",
          "text": "Jobs it can do"
        },
        {
          "tag": "h4",
          "text": "Systems it connects"
        },
        {
          "tag": "p.muted",
          "text": "Runs on Claude, GPT, Gemini or your own model."
        }
      ]
    },
    {
      "index": 4,
      "blocks": [
        {
          "tag": "h2.big",
          "text": "What a normal week looks like."
        },
        {
          "tag": "span.who",
          "text": "You"
        }
      ]
    },
    {
      "index": 5,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Use cases"
        },
        {
          "tag": "a.btn",
          "text": "All use cases ↗",
          "href": "/solutions",
          "prototypeHref": "#solutions"
        }
      ]
    },
    {
      "index": 6,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "In the marketplace"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        },
        {
          "tag": "button.addbtn",
          "text": "+"
        }
      ]
    },
    {
      "index": 7,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Ways to buy"
        },
        {
          "tag": "h4",
          "text": "Download"
        },
        {
          "tag": "p.one",
          "text": "Take the blueprint. You run it."
        },
        {
          "tag": "div.pr",
          "text": "$1,500 one-time"
        },
        {
          "tag": "small",
          "text": "one-time"
        },
        {
          "tag": "button.btn",
          "text": "Buy the blueprint ›"
        },
        {
          "tag": "li.h",
          "text": "What is included:"
        },
        {
          "tag": "li",
          "text": "System design and setup guide"
        },
        {
          "tag": "li",
          "text": "n8n, Zapier, Claude and OpenAI packs"
        },
        {
          "tag": "li",
          "text": "Vibe-coding pack for custom screens"
        },
        {
          "tag": "li",
          "text": "Yours to keep, no subscription"
        },
        {
          "tag": "h4",
          "text": "Implement"
        },
        {
          "tag": "p.one",
          "text": "We build it inside your tools or cloud."
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "a.btn",
          "text": "Book a call ›",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "li.h",
          "text": "Everything in Download, plus:"
        },
        {
          "tag": "li",
          "text": "Set up in your own systems"
        },
        {
          "tag": "li",
          "text": "Runs in your environment"
        },
        {
          "tag": "li",
          "text": "Team training and handover"
        },
        {
          "tag": "li",
          "text": "Fully yours once live"
        },
        {
          "tag": "h4",
          "text": "Hire"
        },
        {
          "tag": "p.one",
          "text": "We host, run and maintain it for you."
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
          "text": "Book a call ›",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "li.h",
          "text": "Everything in Download, plus:"
        },
        {
          "tag": "li",
          "text": "Runs in our managed setup"
        },
        {
          "tag": "li",
          "text": "Monitoring and fixes included"
        },
        {
          "tag": "li",
          "text": "Monthly report on what it did"
        },
        {
          "tag": "li",
          "text": "Move to Implement any time"
        },
        {
          "tag": "h4",
          "text": "Custom"
        },
        {
          "tag": "p.one",
          "text": "More agents, your rules, built around you."
        },
        {
          "tag": "span.tbs",
          "text": "Price to set",
          "priceStatus": "to-set"
        },
        {
          "tag": "a.btn",
          "text": "Book a call ›",
          "href": "/book",
          "prototypeHref": "#book"
        },
        {
          "tag": "li.h",
          "text": "Everything in Implement, plus:"
        },
        {
          "tag": "li",
          "text": "Different tools, steps and rules"
        },
        {
          "tag": "li",
          "text": "More agents where you need them"
        },
        {
          "tag": "li",
          "text": "Hosted by us or in your systems"
        },
        {
          "tag": "li",
          "text": "Safe AI review built in"
        },
        {
          "tag": "b",
          "text": "Not sure which way fits?"
        },
        {
          "tag": "p.muted",
          "text": "Start with a free AI plan, or a paid audit that is credited to the build. All ways to buy →"
        },
        {
          "tag": "a",
          "text": "All ways to buy →",
          "href": "/pricing",
          "prototypeHref": "#pricing"
        },
        {
          "tag": "button.btn",
          "text": "Get your AI plan →"
        }
      ]
    },
    {
      "index": 8,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Works well with"
        },
        {
          "tag": "h2.big",
          "text": "The rest of the team."
        }
      ]
    },
    {
      "index": 9,
      "blocks": [
        {
          "tag": "h2",
          "text": "Start with a two-minute plan."
        },
        {
          "tag": "p.lead",
          "text": "Tell Vox what is slowing you down. You get a plan, and a person from our team follows up."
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

export const computedText = {
  "agent-scout": [
    "",
    "Hire Scout ↓",
    "3 items in the marketplace",
    "Who Scout is.",
    "Curious, Thorough, A little nosy.",
    "What Scout brings to the board.",
    "Marketing on autopilot Research the market →",
    "Never miss a lead Find the right prospects →",
    "Video content engine Spot what is trending →",
    "A week with Scout",
    "Scout solves these.",
    "Sales & Marketing Lead research and outreach Find companies like your best clients and start the conversation. →",
    "Sales & Marketing Social media content Plan, write and schedule a week of posts in your brand voice. →",
    "Sales & Marketing SEO and AI search visibility Get found on Google and in ChatGPT, Perplexity and Gemini answers. →",
    "Skills, blueprints and tools for Scout.",
    "See all 3 ↗",
    "Put Scout to work.",
    "Quill Content agent",
    "Beacon Search agent",
    "Relay Outreach agent",
    "Sage Safety agent",
    "Reel Video agent"
  ],
  "agent-quill": [
    "",
    "Hire Quill ↓",
    "8 items in the marketplace",
    "Who Quill is.",
    "Chatty, On-brand, Never misses a deadline.",
    "What Quill brings to the board.",
    "Marketing on autopilot Write posts and emails →",
    "Never miss a lead Write proposals →",
    "Video content engine Write the scripts →",
    "Support that never sleeps Write help articles →",
    "Safe AI rollout Write the AI policy →",
    "A week with Quill",
    "Quill solves these.",
    "Sales & Marketing Social media content Plan, write and schedule a week of posts in your brand voice. →",
    "Design & Brand Brand consistency kit Templates and rules that keep every channel on brand. →",
    "Customer Experience Client onboarding Collect forms, contracts and setup details automatically. →",
    "Skills, blueprints and tools for Quill.",
    "See all 8 ↗",
    "Put Quill to work.",
    "Scout Research agent",
    "Beacon Search agent",
    "Relay Outreach agent",
    "Sage Safety agent",
    "Reel Video agent"
  ],
  "agent-beacon": [
    "",
    "Hire Beacon ↓",
    "",
    "Who Beacon is.",
    "Calm, Patient, Data-minded.",
    "What Beacon brings to the board.",
    "Marketing on autopilot Get found in search and AI →",
    "Safe AI rollout Make it easy to find help →",
    "A week with Beacon",
    "Beacon solves these.",
    "Sales & Marketing SEO and AI search visibility Get found on Google and in ChatGPT, Perplexity and Gemini answers. →",
    "Design & Brand Website redesign A clear, fast website structured around what visitors need. →",
    "",
    "",
    "Put Beacon to work.",
    "Scout Research agent",
    "Quill Content agent",
    "Relay Outreach agent",
    "Sage Safety agent",
    "Reel Video agent"
  ],
  "agent-relay": [
    "",
    "Hire Relay ↓",
    "10 items in the marketplace",
    "Who Relay is.",
    "Energetic, Persistent, Always polite.",
    "What Relay brings to the board.",
    "Marketing on autopilot Follow up on new leads →",
    "Never miss a lead Reply to leads →",
    "Support that never sleeps Answer common questions →",
    "Support that never sleeps Onboard new clients →",
    "A week with Relay",
    "Relay solves these.",
    "Sales & Marketing Inbound lead response Reply to every new lead, day or night. →",
    "Sales & Marketing Lead research and outreach Find companies like your best clients and start the conversation. →",
    "Customer Experience AI chat and voice support Answer common questions. A person handles the rest. →",
    "Customer Experience Client onboarding Collect forms, contracts and setup details automatically. →",
    "Operations & Admin Admin and data entry Stop copying data between tools and chasing routine tasks. →",
    "Skills, blueprints and tools for Relay.",
    "See all 10 ↗",
    "Put Relay to work.",
    "Scout Research agent",
    "Quill Content agent",
    "Beacon Search agent",
    "Sage Safety agent",
    "Reel Video agent"
  ],
  "agent-sage": [
    "",
    "Hire Sage ↓",
    "",
    "Who Sage is.",
    "Careful, Honest, The one who says “wait”.",
    "What Sage brings to the board.",
    "Marketing on autopilot Keep it safe →",
    "Never miss a lead Keep it safe →",
    "Video content engine Keep it safe →",
    "Support that never sleeps Keep it safe →",
    "Safe AI rollout Check data access →",
    "Safe AI rollout Test real conversations →",
    "A week with Sage",
    "Sage solves these.",
    "Safe AI AI safety check Check what your AI can see, say and do before you launch. →",
    "Safe AI AI agent review An expert review of an agent you or a vendor built. →",
    "Operations & Admin Tool integrations Connect your CRM, billing and project tools so data stays in sync. →",
    "",
    "",
    "Put Sage to work.",
    "Scout Research agent",
    "Quill Content agent",
    "Beacon Search agent",
    "Relay Outreach agent",
    "Reel Video agent"
  ],
  "agent-reel": [
    "",
    "Hire Reel ↓",
    "",
    "Who Reel is.",
    "Playful, Fast, Has an eye for a hook.",
    "What Reel brings to the board.",
    "Video content engine Edit and cut the video →",
    "Video content engine Captions and posting →",
    "A week with Reel",
    "Reel solves these.",
    "Sales & Marketing Short-form video Turn long videos into ready-to-post clips with captions. →",
    "Sales & Marketing Social media content Plan, write and schedule a week of posts in your brand voice. →",
    "",
    "",
    "Put Reel to work.",
    "Scout Research agent",
    "Quill Content agent",
    "Beacon Search agent",
    "Relay Outreach agent",
    "Sage Safety agent"
  ]
};
