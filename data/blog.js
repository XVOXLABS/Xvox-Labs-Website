// Blog content. Page wording and the six first articles' titles, summaries and categories follow the owner's
// references (Dec 2 and Dec 3, 2026). Owner brief of Dec 3, 2026: new hero wording, six articles at a time with
// "Load more", and short article pages written from what Xvox Labs actually offers (data/services.js,
// data/agents.js, data/marketplace.js, data/safe-ai.js). The article text and the articles added to make a
// second batch were drafted for that brief and await the owner's review. No statistics, results, customer
// claims, prices or delivery times. Reading time is calculated from the text (lib/blog.js).
// The earlier prototype placeholder titles stay in data/pages/blog.js and are not shown.
export const blogText = {
  eyebrow: "Blog",
  title: "Ideas that move business forward.",
  lead: "Practical thinking on AI automation, AI agents, software development and digital transformation for growing businesses.",
  description: "Short, practical articles from Xvox Labs on AI automation, AI agents, software development and digital transformation.",
  author: "Xvox team",
  minutes: "{count} min read",
  readArticle: "Read article",
  loadMore: "Load more articles",
  loading: "Loading articles",
  shown: "{count} of {total} articles shown",
  back: "← Back to blog",
};

export const pageSize = 6;

// Listing order: the first six are shown on arrival, each "Load more" adds the next six.
export const articles = [
  {
    slug: "n8n-vs-zapier-choosing-the-right-automation-tool",
    title: "n8n vs Zapier: Choosing the Right Automation Tool",
    summary: "Compare two common approaches to connecting business applications.",
    subtitle: "Start from the workflow you need, then pick the tool that fits it.",
    category: "Automation Tools", visual: "share",
    body: [
      "Zapier offers a visual approach to connecting applications, while n8n supports flexible workflows and can be self-hosted. The right choice depends on your integrations, technical resources and data requirements.",
      "Map one real workflow before choosing a tool. Check authentication, branching, error handling and maintenance requirements. Compare the cost at your expected usage rather than relying on the number on a pricing page.",
      "Ask who will look after it. A workflow that only one person understands is a risk whichever platform runs it, so write down what starts it, what it changes and who is told when it fails.",
      "Our automation blueprints in the marketplace include both n8n and Zapier packs with a setup guide, so the choice of platform can follow your team rather than the other way round. If you would rather have it built for you, our custom agents and workflows service starts by mapping your process.",
    ],
  },
  {
    slug: "five-workflows-every-small-business-can-automate",
    title: "Five Workflows Every Small Business Can Automate",
    summary: "Reduce repetitive administration with practical, low-risk workflows.",
    subtitle: "Five routine jobs that are good places to begin.",
    category: "Business Automation", visual: "bars",
    body: [
      "Good first automations are frequent, follow clear steps and are easy to check. The aim is to take the copying and chasing off your team while the decisions stay with people.",
      "Start with inbound lead response, so every enquiry is captured and answered the same way, and with invoice reminders, so unpaid invoices are followed up politely without someone keeping a list in their head.",
      "Next, look at meeting notes and follow-ups, where action items often get lost, and client onboarding, where forms, contracts and setup details can be collected in one flow. The fifth is reporting: pulling your key numbers from the tools you already use into one weekly view.",
      "Pick one, run it with a person approving anything that reaches a customer, and only then add the next. Xvox Labs offers each of these as a solution, built around the tools you already have.",
    ],
  },
  {
    slug: "ai-agents-vs-traditional-automation-what-should-you-use",
    title: "AI Agents vs Traditional Automation: What Should You Use?",
    summary: "Understand when a rule-based workflow is enough and when AI can help.",
    subtitle: "Rules for predictable steps, agents for work that needs judgment about language.",
    category: "AI Tools & Agents", visual: "target",
    body: [
      "Traditional automation follows fixed rules: when this happens, do that. It is predictable, easy to test and usually the right answer for moving data between tools, sending a scheduled message or updating a record.",
      "An AI agent helps when the input varies and has to be read and interpreted, such as sorting enquiries, drafting a reply in your brand voice or summarising research. The output is not guaranteed, so it needs checks.",
      "Many workflows use both. Rules carry the information from step to step, and an agent handles the one step that involves language. Keeping that boundary clear makes problems much easier to find.",
      "If you are unsure, begin with the rule. Add an agent where the rule keeps breaking on exceptions, and decide in advance which actions need a person to approve them.",
    ],
  },
  {
    slug: "monthly-automation-check-up",
    title: "Monthly Automation Check-Up",
    summary: "A short routine to catch broken runs before your customers do.",
    subtitle: "Automations need an owner and a regular look.",
    category: "Business Automation", visual: "boxes",
    body: [
      "Connected tools change. A renamed field, an expired login or a new form step can stop a workflow without any obvious sign, and the first person to notice may be a customer.",
      "Once a month, open the run history of each automation and look for failures, skipped items and unusual volumes. Test one real example from start to finish and confirm the result arrived where it should.",
      "Check access as well. Remove connections that are no longer used, confirm who receives error alerts and make sure the person listed as owner still does that job.",
      "Finish by noting what changed in the business since last month. If the process is different now, update the workflow and its written steps together, so the next check starts from the truth.",
    ],
  },
  {
    slug: "ai-automation-tools-guide",
    title: "AI Automation Tools Guide",
    summary: "The tools worth learning first, and what each one is good at.",
    subtitle: "Think in layers: an assistant, a connector and the tools that hold your data.",
    category: "AI Tools & Agents", visual: "dots",
    body: [
      "Most small-business setups have three layers. An AI assistant such as Claude or ChatGPT reads and writes. A workflow platform such as n8n or Zapier moves information between applications. Your everyday tools, from email to your CRM, hold the data.",
      "Learn the assistant first. Set up shared projects, clear instructions and sensible permissions so the whole team gets consistent results instead of everyone starting from a blank prompt.",
      "Then add the connector for one repeated task. Keep it small, give it a name that says what it does and record what happens when it fails.",
      "Our AI workspace setup service configures projects, skills, connectors and permissions around the way your team works, and multi-tool orchestration designs and tests the handoffs between the tools you already pay for.",
    ],
  },
  {
    slug: "understanding-mcp",
    title: "Understanding MCP",
    summary: "How AI tools connect to your apps, explained without the jargon.",
    subtitle: "A shared way for AI assistants to reach your tools and data.",
    category: "Technology", visual: "share",
    body: [
      "MCP stands for Model Context Protocol. It is an open standard that describes how an AI assistant can connect to other software, so each connection does not have to be invented from scratch.",
      "In practice, an MCP server sits in front of an application and offers a defined set of things the assistant may do, such as searching documents or creating a record. The assistant can only use what the server offers and the account behind it is allowed to reach.",
      "That makes permissions the important part. Before connecting anything, decide what the assistant needs to read, what it may change and which actions should wait for a person.",
      "Treat each new connection like giving access to a new colleague: start narrow, review what it did and widen it only when there is a reason to.",
    ],
  },
  {
    slug: "how-to-automate-inbound-leads-without-losing-the-human-touch",
    title: "How to Automate Inbound Leads Without Losing the Human Touch",
    summary: "A practical workflow for capturing and following up with enquiries.",
    subtitle: "Let automation handle the routine and hand real conversations to a person.",
    category: "Business Automation", visual: "pills",
    body: [
      "An enquiry usually needs the same first steps: record it, work out what is being asked, send a useful first reply and make sure someone follows up. Those steps are easy to describe, which makes them good to automate.",
      "Capture every source in one place first. Then let a workflow acknowledge the enquiry and gather the missing details, using wording your team has approved.",
      "Decide the handover before you switch anything on. In our agent team, Relay follows up on leads by email and call, never pressures people or messages anyone who opted out, and a person takes over as soon as a lead is ready to talk.",
      "Read a sample of conversations regularly. If replies sound unlike you, or people keep asking the same follow-up question, improve the wording and the information the workflow starts with.",
    ],
  },
  {
    slug: "keeping-people-in-control-of-ai-agents",
    title: "Keeping People in Control of AI Agents",
    summary: "Where approval steps belong, and who should own them.",
    subtitle: "An agent should know what it may do alone and what has to wait.",
    category: "Safe AI", visual: "approve",
    body: [
      "The question is not whether to trust an agent, but which actions can be undone. Research and drafts are cheap to correct. Anything sent, published, changed or paid deserves a person's approval.",
      "Write the rule into the workflow rather than relying on memory. At Xvox Labs, content from Quill waits for approval, Beacon proposes site fixes for a person to apply, and Reel does not publish a video until someone has watched it.",
      "Give every approval an owner. A queue that belongs to everyone tends to be checked by no one, and a rushed approval is no safer than none.",
      "Sage, our safety agent, checks agents for safety, privacy and a human in the loop. It flags concerns and a person decides, with each finding going to a named person on your team.",
    ],
  },
  {
    slug: "before-your-ai-app-goes-live",
    title: "What to Check Before Your AI App Goes Live",
    summary: "Five areas to review before real people depend on it.",
    subtitle: "A working demo is not the same as something ready to ship.",
    category: "Safe AI", visual: "shield",
    body: [
      "Security comes first: keys kept out of the code and the browser, each user able to see only their own data, limited agent permissions and some thought about prompt injection.",
      "Then reliability and responsibility. Test what happens when the AI answers wrongly, set limits on usage and cost, tell people when they are talking to an AI and know what personal data it can reach.",
      "Usability and readiness complete the list. Let people try it without help, show them what to do when something fails, and log what the AI did so you can tell when it stops working.",
      "These are the five areas of our Safe AI Review, which gives a verdict, ranked findings and a plan for fixes. You can start with the free self-check on this site.",
    ],
  },
  {
    slug: "ready-made-blueprint-or-custom-build",
    title: "Ready-Made Blueprint or Custom Build?",
    summary: "How to decide between starting from a pattern and building your own.",
    subtitle: "It depends on how unusual your process is and who will run it.",
    category: "Software Development", visual: "blocks",
    body: [
      "A ready-made blueprint suits a common process that your team is comfortable setting up. Ours describe the agents, workflows and approval steps, with flow diagrams, a setup guide and automation packs.",
      "The marketplace also holds smaller pieces, including Claude skills, automation packs, micro tools and templates, for when you only need one part of the job.",
      "A custom build makes sense when your process has its own rules, connects tools in an unusual way or involves sensitive decisions. It starts with mapping the process and agreeing where people stay in the loop.",
      "If you cannot yet describe the process in a few steps, do that first. It is useful whichever route you take, and it often shows that only part of the work needs anything custom.",
    ],
  },
  {
    slug: "meet-the-agent-team",
    title: "Which Agent Does Which Job?",
    summary: "A plain guide to the six agents and the limits each one keeps.",
    subtitle: "Each agent has a clear job and something it never does.",
    category: "AI Tools & Agents", visual: "team",
    body: [
      "Scout is the research agent. It watches competitors and markets, and only reads and reports. Quill drafts posts, emails and creatives in your brand voice, and every draft waits for a person.",
      "Beacon keeps you visible in search and AI answers by proposing fixes. Relay follows up on leads by email and call, and hands over to a person when a lead is ready to talk.",
      "Reel cuts, captions and formats video for each channel. Sage checks the others for safety and privacy, flags what it finds and leaves the decision to a person.",
      "You rarely need all of them at once. Start with the job that is taking the most attention, or ask Vox to help you plan which pieces fit your business.",
    ],
  },
  {
    slug: "start-small-with-a-focused-tool",
    title: "Start Small: One Problem, One Working Tool",
    summary: "Why a focused tool or MVP is a sensible first software step.",
    subtitle: "Prove that one thing is useful before building around it.",
    category: "Software Development", visual: "window",
    body: [
      "Large software plans are hard to judge before anyone has used them. A small tool built around one clearly defined problem gives your team something real to react to.",
      "Frame the problem first: who has it, how often, what they do today and how you will know the tool helped. Leave out everything that does not serve that answer.",
      "Then build the shortest path through the task and put it in front of the people who will use it. Their questions will tell you what to add and what to drop.",
      "Our nano tools and MVPs service covers problem framing and a working tool, followed by a handover or hosting depending on the project. Some small tools are already in the marketplace.",
    ],
  },
];
