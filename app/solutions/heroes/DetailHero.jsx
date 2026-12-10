import { solutionOrchestration } from "@/data/solutionsPages";
import { Avatar, Dots, Tick } from "./kit";
import { screens } from "./screens";
import styles from "./detailHero.module.css";

// One hero picture for every solution detail page (owner, Dec 8, 2026): the same window and phone at the same
// size, with a different screen inside for each solution. All words come from the page's own records.

function fromSolution(solution) {
  const flow = solutionOrchestration(solution);
  return {
    key: solution.slug,
    title: solution.title,
    pain: solution.pain,
    // Solutions without their own workflow share a generic trigger; the page's problem line says more
    trig: solution.workflow.trigger === "The problem shows up" ? solution.pain : flow.trig,
    steps: flow.ag.map(({ id, t, tools, mem }) => ({ agent: id, text: t, tools: tools ?? [], mem })),
    points: solution.with,
    checks: flow.checks,
    out: flow.out,
    tools: [...new Set(flow.ag.flatMap(({ tools }) => tools ?? []))],
    agent: flow.ag[0]?.id,
  };
}

function fromCaseStudy(page) {
  const { flow, capabilities, flowTitle } = page.solution;
  const items = capabilities.map(({ title }) => title);
  const path = flow?.length ? flow : [];
  return {
    key: page.slug,
    title: page.name,
    trig: flowTitle,
    steps: path.map((step) => ({ text: step.text, group: step.group })),
    points: items,
    tools: page.works.tags,
    out: path.length ? path[path.length - 1].text : items[0],
  };
}

export default function DetailHero({ solution, page, tone }) {
  const c = solution ? fromSolution(solution) : fromCaseStudy(page);
  const Screen = screens[c.key] ?? screens.default;
  return (
    <div className={styles.stage} aria-hidden="true" data-visual={c.key} style={tone ? { "--tone": tone } : undefined}>
      <span className={styles.orb} />
      <div className={styles.window}>
        <Dots title={c.title} />
        <div className={styles.screen}>
          <Screen c={c} />
        </div>
      </div>
      <div className={styles.phone}>
        <span className={styles.notch} />
        {c.agent ? <Avatar id={c.agent} size={44} /> : <Tick />}
        <p>{c.out}</p>
        <ul>
          {c.points.filter((point) => point !== c.out).slice(0, 3).map((point) => <li key={point}><Tick />{point}</li>)}
        </ul>
      </div>
    </div>
  );
}
