// Ask Vox knowledge (VOX-1, Dec 7, 2026): answers questions about Xvox Labs' solutions and services from the
// site's own records, with no AI service and nothing invented. Every sentence comes from data/solutions.js,
// data/solutionDetails.js, data/services.js, data/serviceDetails.js, data/agents.js or data/departments.js. When
// the records do not hold the answer (pricing, timelines, anything unknown) the reply says so and points to Contact.
// Pure functions, no browser APIs: answer(text, context, pageHint) -> { text, links, contact, context } or null.
import { agents } from "@/data/agents";
import { contactEmail } from "@/data/contact";
import { departments } from "@/data/departments";
import { serviceDetails, areaDetails } from "@/data/serviceDetails";
import { servicePillars, services, serviceHref } from "@/data/services";
import { solutionDetails } from "@/data/solutionDetails";
import { solutions } from "@/data/solutions";
import { keymap } from "@/data/vox";

const STOP = new Set(("a an and are as at be but by can could do does for from get got has have how i if in into is it its just me my of on or our so " +
  "tell that the their them then there these this to us we what when where which who will with would you your about please want need know more some any " +
  "xvox labs vox ask explain describe give show also like help").split(" "));
const norm = (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const stem = (w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
const words = (s) => norm(s).split(" ").filter(Boolean);
const tokens = (s) => words(s).filter((w) => !STOP.has(w)).map(stem);

const agentName = Object.fromEntries(agents.map((a) => [a.id, a.name]));
const agentById = Object.fromEntries(agents.map((a) => [a.id, a]));
const deptById = Object.fromEntries(departments.map((d) => [d.id, d]));
const sentences = (s) => s.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((x) => x.trim()) ?? [s];
const hasList = (a) => Array.isArray(a) && a.length > 0;
const bullets = (list) => list.map((x) => `• ${x}`).join("\n");

// One entry per solution, service, service area and agent.
const entries = [];
solutions.forEach((s) => entries.push({
  kind: "solution", id: s.slug, title: s.title, href: `/solutions/${s.slug}`, rec: s,
  head: tokens(s.title), body: tokens([s.pain, s.summary, s.description, ...(s.with ?? [])].join(" ")),
  hint: keymap.filter((k) => k.solution === s.slug).map((k) => new RegExp(k.pattern, k.flags)),
}));
services.forEach((s) => entries.push({
  kind: "service", id: s.id, title: s.title, href: serviceHref(s), rec: s,
  head: tokens(s.title), body: tokens([s.summary, s.description, ...(s.deliverables ?? [])].join(" ")), hint: [],
}));
servicePillars.forEach((p) => entries.push({
  kind: "area", id: p.id, title: p.name, href: `/services/${p.id}`, rec: p,
  head: tokens(p.name), body: tokens(p.line), hint: [],
}));
agents.forEach((a) => entries.push({
  kind: "agent", id: a.id, title: a.name, href: null, rec: a,
  head: tokens(`${a.name} ${a.role}`), body: tokens(`${a.line} ${a.bestFor ?? ""}`), hint: [],
}));

// Rare words count more than words used by many entries.
const df = new Map();
entries.forEach((e) => new Set([...e.head, ...e.body]).forEach((w) => df.set(w, (df.get(w) ?? 0) + 1)));
const idf = (w) => Math.log(1 + entries.length / (df.get(w) ?? entries.length));

function score(entry, query, raw, allow) {
  if (allow && !allow.includes(entry.kind)) return 0;
  let total = 0;
  const q = new Set(query);
  q.forEach((w) => {
    if (entry.head.includes(w)) total += 3 * idf(w);
    else if (entry.body.includes(w)) total += idf(w);
  });
  const title = norm(entry.title);
  if (title && (` ${raw} `).includes(` ${title} `)) total += 10;
  if (entry.kind === "agent" && !(` ${raw} `).includes(` ${norm(entry.title)} `)) total = 0;
  if (total > 0) entry.hint.forEach((re) => { if (re.test(raw)) total += 1.5; });
  return total;
}

const MIN = 3.2;
function find(text, preferred) {
  const raw = norm(text);
  const query = [...new Set(tokens(text))];
  const allow = /\bservices?\b/.test(raw) && !/\bsolutions?\b/.test(raw) ? ["service", "area"]
    : /\bsolutions?\b/.test(raw) && !/\bservices?\b/.test(raw) ? ["solution"] : preferred;
  const ranked = entries.map((e) => ({ e, s: score(e, query, raw, allow) })).filter((x) => x.s >= MIN).sort((a, b) => b.s - a.s);
  return ranked;
}

// What the visitor wants to know about the entry.
function intentOf(raw) {
  if (/\b(price|prices|pricing|cost|costs|how much|fee|fees|quote|budget|cheap|expensive|rate|rates|charge|plan cost|subscription)\b/.test(raw)) return "price";
  if (/\b(how long|timeline|turnaround|duration|deadline|how fast|how quickly|how soon|delivery time)\b/.test(raw)) return "time";
  if (/\b(compare|comparison|versus|vs|difference|differences|better|between)\b/.test(raw)) return "compare";
  if (/\b(integrat\w*|connect\w*|works? with|compatible|tools?|software|platform)\b/.test(raw)) return "tools";
  if (/\b(how (does|do|will|would|is)|how it works?|process|steps?|workflow|what happens|work)\b/.test(raw)) return "how";
  if (/\b(includ\w*|features?|deliver\w*|get|offer\w*|cover\w*|provide\w*|capabilit\w*|function\w*|what do i|contain\w*)\b/.test(raw)) return "includes";
  if (/\b(benefit\w*|advantage\w*|why|outcome\w*|result\w*|value|improve\w*|help\w*|use cases?|good for|suit\w*|who is it for|for whom)\b/.test(raw)) return "benefits";
  if (/\b(link|page|url|where can i)\b/.test(raw)) return "link";
  return "overview";
}

const email = contactEmail.to;
const unavailable = (what) => ({
  text: what === "That"
    ? `I do not have that information, and I will not guess. Our team can answer it directly: use Contact below or email ${email}.`
    : `${what} is not published on our site, and I will not guess. Our team can answer it directly: use Contact below or email ${email}.`,
  contact: true,
});

// Site text for a solution, without sentences that point at the page layout ("below").
function solutionText(s) {
  const detail = (solutionDetails[s.slug] ?? "").trim();
  const kept = sentences(detail).filter((x) => !/\b(below|example run)\b/i.test(x)).slice(0, 3).join(" ");
  return kept || s.description;
}

function describe(entry, intent) {
  const r = entry.rec;
  const links = entry.href ? [{ label: `Open ${entry.title}`, href: entry.href }] : [];
  if (entry.kind === "solution") {
    const names = (r.agentIds ?? []).map((id) => agentName[id]).filter(Boolean);
    if (intent === "how") {
      const w = r.workflow;
      if (!w) return { text: `${r.title}: ${hasList(r.with) ? bullets(r.with) : r.summary}`, links };
      return {
        text: `How ${r.title} works:\n${w.trigger}.\n${bullets(w.steps.map((st) => `${agentName[st.agent] ?? st.agent}: ${st.does}`))}\nResult: ${w.outcome}.\nA person approves the work before it goes out.`,
        links,
      };
    }
    if (intent === "benefits") {
      return { text: `What ${r.title} changes:\n${bullets(r.with)}${hasList(r.without) ? `\n\nWithout it: ${r.without.join("; ").toLowerCase()}.` : ""}`, links };
    }
    if (intent === "includes") {
      return { text: `${r.title} gives you:\n${bullets(r.with)}${names.length ? `\n\nAgents on it: ${names.join(", ")}.` : ""}`, links };
    }
    if (intent === "tools") {
      // The solution page lists the first agent's tools under "Works with"; this answer matches that list.
      const tools = agentById[(r.agentIds ?? [])[0]]?.tools ?? [];
      return tools.length
        ? { text: `The ${r.title} page lists these tools under "Works with": ${tools.join(", ")}. If you need a tool that is not listed, I cannot confirm it, so ask the team.`, links, contact: true }
        : unavailable(`The tool list for ${r.title}`);
    }
    return { text: `${r.title}: ${r.description}\n\n${solutionText(r)}${names.length ? `\n\nAgents on it: ${names.join(", ")}.` : ""}`, links };
  }
  if (entry.kind === "service") {
    if (intent === "includes" || intent === "how") {
      return { text: `${r.title} includes:\n${bullets(r.deliverables ?? [])}\n\n${r.summary}`, links };
    }
    if (intent === "benefits") return { text: `${r.title}: ${r.summary}\n\n${(serviceDetails[r.id] ?? r.description)}`, links };
    return { text: `${r.title}: ${r.description}\n\n${serviceDetails[r.id] ?? ""}\n\nYou get:\n${bullets(r.deliverables ?? [])}`.replace(/\n\n\n/g, "\n\n"), links };
  }
  if (entry.kind === "area") {
    const list = services.filter((s) => s.pillar === r.id);
    return {
      text: `${r.name}: ${r.line}\n\n${areaDetails[r.id] ?? ""}\n\nServices in this area:\n${bullets(list.map((s) => s.title))}`.replace(/\n\n\n/g, "\n\n"),
      links,
    };
  }
  // agent
  return { text: `${r.name} is our ${r.role.toLowerCase()}. ${r.line}${r.bestFor ? ` Best for: ${r.bestFor.charAt(0).toLowerCase()}${r.bestFor.slice(1)}` : ""}`, links: [] };
}

function compare(a, b) {
  const line = (e) => {
    const r = e.rec;
    if (e.kind === "solution") return `${r.title}: ${r.summary}\n${bullets((r.with ?? []).slice(0, 3))}\nAgents: ${(r.agentIds ?? []).map((id) => agentName[id]).join(", ")}.`;
    if (e.kind === "service") return `${r.title}: ${r.summary}\n${bullets((r.deliverables ?? []).slice(0, 3))}`;
    if (e.kind === "area") return `${r.name}: ${r.line}`;
    return `${r.name} (${r.role}): ${r.line}`;
  };
  return { text: `${line(a)}\n\n${line(b)}`, links: [a, b].filter((e) => e.href).map((e) => ({ label: `Open ${e.title}`, href: e.href })) };
}

const ctxOf = (e, intent) => (e ? { kind: e.kind, id: e.id, intent } : null);
const entryOf = (ctx) => (ctx ? entries.find((e) => e.kind === ctx.kind && e.id === ctx.id) : null);

const CONTACT_RE = /\b(contact|talk to|talk with|speak (to|with)|human|real person|someone from|reach you|reach out|book a call|discovery call|email you|phone number|call you|get in touch)\b/;
const COMPANY_RE = /\b(who are you|what (is|does) xvox|what do you do|what does the company do|about (xvox|you|the company)|tell me about (xvox|yourself|the company))\b/;
const LIST_RE = /\b(list|all|which|what) (the )?(your )?(solutions|services)\b|\bwhat (solutions|services)\b|\b(solutions|services) (do you|you) (offer|have|provide)\b/;
// A reply that leans on the topic already discussed ("how does it work?", "and the benefits?").
const FOLLOWUP_RE = /\b(it|this|that|these|those|they|them|its|their|one)\b|^(and|also|what about|how about|ok|okay)\b/;

// Whether a typed message is a question for the knowledge base rather than an answer to Vox's intake questions.
export function looksLikeQuestion(text) {
  const raw = norm(text);
  return /\?\s*$/.test(text.trim()) || /^(what|which|who|how|why|when|where|can|could|do|does|is|are|will|would|tell|explain|describe|compare|show|give|list|i want to know|i would like to know|any)\b/.test(raw);
}

// Whether Vox can answer this message from the site (a clear solution or service, the company, contact, or a follow-up).
export function knows(text, context, pageHint) {
  const raw = norm(text);
  if (CONTACT_RE.test(raw) || COMPANY_RE.test(raw) || LIST_RE.test(raw)) return true;
  if (find(text, null)[0]?.s >= 6) return true;
  return Boolean((context || pageHint) && FOLLOWUP_RE.test(raw) && looksLikeQuestion(text));
}

// pageHint: the entry for the page the visitor is on (e.g. { kind: "solution", id: "leads-go-cold" }).
export function answer(text, context = null, pageHint = null) {
  const raw = norm(text);
  const intent = intentOf(raw);
  const ranked = find(text, null);
  const top = ranked[0]?.e;
  const named = top && ranked[0].s >= 10;

  if (CONTACT_RE.test(raw) && !named) {
    return { text: `You can reach the team by booking a discovery call or by email at ${email}. A person replies.`, links: [], contact: true, context };
  }
  if (COMPANY_RE.test(raw) && !named) {
    return {
      text: `Xvox Labs builds AI agents and automation for businesses. You can start with a solution for a specific problem, or choose an expert service: ${servicePillars.map((p) => p.name).join(", ")}. Our agents: ${agents.filter((a) => a.id !== "vox").map((a) => `${a.name} (${a.role.toLowerCase()})`).join(", ")}. Ask me about any solution or service.`,
      links: [{ label: "Browse solutions", href: "/solutions" }, { label: "Browse services", href: "/services" }], context: null,
    };
  }
  if (LIST_RE.test(raw) && !named) {
    if (/\bservices?\b/.test(raw)) {
      return { text: `Our services:\n${servicePillars.map((p) => `• ${p.name}: ${p.line}`).join("\n")}\n\nAsk about any one for details.`, links: [{ label: "Browse services", href: "/services" }], context: null };
    }
    return { text: `Our solutions, by problem area:\n${departments.map((d) => `• ${d.name}: ${solutions.filter((s) => s.category === d.id).map((s) => s.title).join(", ")}`).join("\n")}\n\nAsk about any one for details.`, links: [{ label: "Browse solutions", href: "/solutions" }], context: null };
  }

  // Comparison of two entries, or the one in context against a new one.
  if (intent === "compare") {
    const known = entryOf(context);
    const pair = [];
    // "Compare it with X": the topic already discussed comes first.
    if (known && FOLLOWUP_RE.test(raw)) pair.push(known);
    ranked.forEach(({ e }) => { if (pair.length < 2 && !pair.includes(e)) pair.push(e); });
    if (pair.length === 1 && known && known !== pair[0]) pair.unshift(known);
    if (pair.length >= 2) {
      const r = compare(pair[0], pair[1]);
      return { ...r, context: ctxOf(pair[1], "overview") };
    }
    return { ...unavailable("A comparison of those"), context };
  }

  // A follow-up ("how does it work?", "what does it cost?") uses the topic of the conversation or of the page.
  const known = entryOf(context) ?? (pageHint ? entries.find((e) => e.kind === pageHint.kind && e.id === pageHint.id) : null);
  const strongAt = intent === "price" || intent === "time" ? 6 : 4.5;
  let entry = top && ranked[0].s >= strongAt ? top : null;
  if (!entry && known && FOLLOWUP_RE.test(raw)) entry = known;
  if (!entry && top && intent !== "price" && intent !== "time") entry = top;

  if (intent === "price") {
    return { ...unavailable(entry ? `Pricing for ${entry.title}` : "Pricing"), links: entry?.href ? [{ label: `Open ${entry.title}`, href: entry.href }] : [], context: entry ? ctxOf(entry, "price") : context };
  }
  if (intent === "time") {
    return { ...unavailable(entry ? `A timeline for ${entry.title}` : "Timelines"), links: [], context: entry ? ctxOf(entry, "time") : context };
  }
  if (!entry) return { ...unavailable("That"), context };

  const out = describe(entry, intent);
  // A solution and a service on the same subject: mention the other one once, only when it is a close match.
  const other = ranked.find(({ e, s }) => e !== entry && e.kind !== entry.kind && e.kind !== "agent" && s >= (ranked[0]?.s ?? 0) * 0.6 && ranked[0]?.e === entry);
  let outText = out.text;
  const links = [...(out.links ?? [])];
  if (other && intent === "overview") {
    outText += `\n\nRelated: ${other.e.title} (${other.e.kind === "service" ? "service" : "solution"}).`;
    if (other.e.href) links.push({ label: `Open ${other.e.title}`, href: other.e.href });
  }
  return { text: outText, links, contact: out.contact, context: ctxOf(entry, intent) };
}
