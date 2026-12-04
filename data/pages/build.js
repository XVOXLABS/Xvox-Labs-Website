// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// Every text block of this page in order. fromData = the same text also lives in a data/ list.
// hidden + reason "placeholder" = not shown publicly (decision Nov 21, 2026); text kept for reference.
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.
// Approved change (owner, Nov 27, 2026; CLAUDE.md REF-15): “Recommended pieces glow green.” now reads
// “Recommended pieces are highlighted in orange.”

// Approved change (owner, Dec 4, 2026; CLAUDE.md BUILD-1): the two "Or start complete" buttons are renamed
// "Marketplace" (opens /marketplace) and "Ask Vox".

export const page = {
  "prototypeRoute": "#build",
  "route": "/build",
  "sections": [
    {
      "index": 0,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Mission board"
        },
        {
          "tag": "h1",
          "text": "Every agent is a piece. Solve the puzzle."
        },
        {
          "tag": "p.lead",
          "text": "Pick a mission, snap the right agents onto each job, and watch your blueprint build itself. Finish the board to unlock your plan."
        }
      ]
    },
    {
      "index": 1,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Mission board"
        },
        {
          "tag": "h2.big",
          "text": "Pick a problem. Snap agents in to solve it."
        },
        {
          "tag": "p.lead",
          "text": "Each agent is a puzzle piece with its own skills. Drag the right piece onto each job, or tap an agent and then a job. The blueprint writes itself as you go."
        },
        {
          "tag": "a.btn",
          "text": "Open full screen ↗",
          "href": "/build",
          "prototypeHref": "#build"
        },
        {
          "tag": "button",
          "text": "✦ Marketing on autopilot"
        },
        {
          "tag": "button",
          "text": "◎ Never miss a lead"
        },
        {
          "tag": "button",
          "text": "▶ Video content engine"
        },
        {
          "tag": "button",
          "text": "◐ Support that never sleeps"
        },
        {
          "tag": "button",
          "text": "⛨ Safe AI rollout"
        },
        {
          "tag": "b",
          "text": "Marketing on autopilot",
          "fromData": true
        },
        {
          "tag": "small",
          "text": "5 jobs on this board · 4 still open"
        },
        {
          "tag": "b",
          "text": "1/5"
        },
        {
          "tag": "span.pts",
          "text": "0 XP"
        },
        {
          "tag": "span.job",
          "text": "Research the market",
          "fromData": true
        },
        {
          "tag": "div.drop",
          "text": "Drop an agent here"
        },
        {
          "tag": "span.rec",
          "text": "Hint: needs a research agent"
        },
        {
          "tag": "span.job",
          "text": "Write posts and emails",
          "fromData": true
        },
        {
          "tag": "div.drop",
          "text": "Drop an agent here"
        },
        {
          "tag": "span.rec",
          "text": "Hint: needs a content agent"
        },
        {
          "tag": "span.job",
          "text": "Get found in search and AI",
          "fromData": true
        },
        {
          "tag": "div.drop",
          "text": "Drop an agent here"
        },
        {
          "tag": "span.rec",
          "text": "Hint: needs a search agent"
        },
        {
          "tag": "span.job",
          "text": "Follow up on new leads",
          "fromData": true
        },
        {
          "tag": "div.drop",
          "text": "Drop an agent here"
        },
        {
          "tag": "span.rec",
          "text": "Hint: needs a outreach agent"
        },
        {
          "tag": "span.job",
          "text": "Keep it safe",
          "fromData": true
        },
        {
          "tag": "b",
          "text": "Sage",
          "fromData": true
        },
        {
          "tag": "span.lock",
          "text": "Included"
        },
        {
          "tag": "h5",
          "text": "Your agents · drag onto a job, or tap one then tap a job"
        },
        {
          "tag": "button.tag2",
          "text": "i Scout Research agent Skills: Competitor tracking, Market and trend research, Prospect list building, Weekly briefs Connects to: Google Search, Meta Ad Library, LinkedIn, Google Sheets"
        },
        {
          "tag": "button.tag2",
          "text": "i Quill Content agent Skills: Brand-voice writing, Social posts and captions, Emails and proposals, Scripts Connects to: Meta Business Suite, Canva, Google Drive, Notion"
        },
        {
          "tag": "button.tag2",
          "text": "i Beacon Search agent Skills: SEO audits, AI answer visibility (AEO), Page fixes and structure, Search reports Connects to: Google Search Console, Google Analytics, WordPress, Webflow"
        },
        {
          "tag": "button.tag2",
          "text": "i Relay Outreach agent Skills: Speed-to-lead replies, Follow-up sequences, Call booking, CRM updates Connects to: Zoho CRM, Gmail, Calendly, WhatsApp Business"
        },
        {
          "tag": "button.tag2",
          "text": "i Sage Safety agent Skills: Privacy and data-access checks, Conversation testing, Human-in-the-loop rules, Safety reports Connects to: Your agents, Zoho One, monday.com, Audit logs"
        },
        {
          "tag": "button.tag2",
          "text": "i Reel Video agent Skills: Clip finding, Multi-format cutting, Captions and subtitles, Scheduling video posts Connects to: CapCut, Premiere Pro, Descript, YouTube"
        },
        {
          "tag": "button.btn",
          "text": "Fill with recommended"
        },
        {
          "tag": "button.btn",
          "text": "Reset board"
        },
        {
          "tag": "button.btn",
          "text": "Ask Vox for help →"
        },
        {
          "tag": "span.eyebrow",
          "text": "Live blueprint"
        },
        {
          "tag": "h3",
          "text": "How your team solves “marketing on autopilot”"
        },
        {
          "tag": "li.miss",
          "text": "1 Missing: research the market Add a piece to fill this step."
        },
        {
          "tag": "li.miss",
          "text": "2 Missing: write posts and emails Add a piece to fill this step."
        },
        {
          "tag": "li.miss",
          "text": "3 Missing: get found in search and ai Add a piece to fill this step."
        },
        {
          "tag": "li.miss",
          "text": "4 Missing: follow up on new leads Add a piece to fill this step."
        },
        {
          "tag": "li",
          "text": "5. Sage checks Sage checks what every agent can see and flags anything risky. Human checkpoint · A person reads the weekly safety report."
        },
        {
          "tag": "h5",
          "text": "Systems it connects"
        },
        {
          "tag": "span.chip",
          "text": "Your agents",
          "fromData": true
        },
        {
          "tag": "span.chip",
          "text": "Zoho One",
          "fromData": true
        },
        {
          "tag": "span.chip",
          "text": "monday.com",
          "fromData": true
        },
        {
          "tag": "span.chip",
          "text": "Audit logs",
          "fromData": true
        },
        {
          "tag": "p.note",
          "text": "4 steps to go. Recommended pieces are highlighted in orange."
        }
      ]
    },
    {
      "index": 2,
      "blocks": [
        {
          "tag": "span.eyebrow",
          "text": "Or start complete"
        },
        {
          "tag": "h2.big",
          "text": "The full team, already assembled."
        },
        {
          "tag": "a.btn",
          "text": "Marketplace ↗",
          "href": "/marketplace",
          "prototypeHref": "#solution-marketing-team"
        },
        {
          "tag": "button.btn",
          "text": "Ask Vox"
        }
      ]
    },
    {
      "index": 3,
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
