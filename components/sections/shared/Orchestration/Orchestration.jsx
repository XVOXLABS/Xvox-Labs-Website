"use client";

import Image from "next/image";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import { agents } from "@/data/agents";
import { orchestrations, orchestrationText as T } from "@/data/orchestration";
import { agentImageSize } from "@/lib/agentImages";
import { fill } from "@/lib/content";
import { PAUSE, REDUCED_PAUSE, createClock, decide, edges, memoryIntro, run } from "@/lib/orchestration";
import styles from "./Orchestration.module.css";
import { roundedPath } from "./motion/geometry";
import Hub from "./motion/Hub";
import Typewriter, { PlanLine } from "./motion/Typewriter";
import motion from "./motion/motion.module.css";
import { useCinema } from "./motion/useCinema";
import { scenes, triggerDelay } from "./scenes";

const REDUCED = "(prefers-reduced-motion: reduce)";
const WIDE = "(min-width: 1200px)";
const agentById = (id) => agents.find((a) => a.id === id);

// The Reject note ("Make it shorter"), taken from the run-log line that already holds it.
const NOTE = (T.log.rejected[1].match(/“(.+?)”/) || [])[1];

function initial({ spec, cinematic }) {
  return { status: T.status.ready, nodes: {}, lit: {}, checks: [], log: [], empty: true, mem: memoryIntro(spec), memAct: false, buttons: false, hub: !!cinematic, run: 0, saved: [] };
}

const node = (state, key, change) => ({ ...state, nodes: { ...state.nodes, [key]: { ...state.nodes[key], ...change } } });

function reducer(state, a) {
  switch (a.type) {
    case "reset":
      return { ...state, nodes: {}, lit: {}, checks: [], log: [], empty: false, mem: a.mem, memAct: false, buttons: false, hub: false, run: state.run + 1, saved: [] };
    case "hub":
      return { ...state, status: T.status.ready, nodes: {}, lit: {}, checks: [], log: [], empty: true, mem: a.mem, memAct: false, buttons: false, hub: true, saved: [] };
    case "status":
      return { ...state, status: a.text };
    case "act":
      return node(state, a.key, { act: true, done: false });
    case "fin":
      return node(state, a.key, { act: false, wait: false, done: true });
    case "idle":
      return node(state, a.key, { act: false, wait: false });
    case "wait":
      return node(state, "human", a.on ? { act: true, wait: true } : { wait: false });
    case "warn":
      return node(state, "sage", { warn: a.on });
    case "lit":
      return { ...state, lit: { ...state.lit, [a.key]: true } };
    case "check": {
      const checks = [...state.checks];
      checks[a.i] = a.state;
      return { ...state, checks };
    }
    case "log":
      return { ...state, log: [...state.log, a.entry] };
    case "memory":
      return { ...state, mem: a.text, memAct: true, saved: state.saved.includes(a.raw) ? state.saved : [...state.saved, a.raw] };
    case "memOff":
      return { ...state, memAct: false };
    case "buttons":
      return { ...state, buttons: a.on };
    default:
      return state;
  }
}

// Connection paths between node boxes, relative to the graph (prototype drawOrc).
function paths(grid, spec, wide = true) {
  const R = grid.getBoundingClientRect();
  const box = (n) => {
    const r = grid.querySelector(`[data-n="${n}"]`).getBoundingClientRect();
    return { l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top, cx: (r.left + r.right) / 2 - R.left, cy: (r.top + r.bottom) / 2 - R.top };
  };
  // Stacked layout (homepage animation only): right-angled rails in the side gutters, the flag and loop on the right.
  if (!wide) {
    const left = 12;
    const right = R.width - 12;
    return edges(spec).map(([from, to, kind]) => {
      const a = box(from);
      const b = box(to);
      const x = kind ? right : left;
      const ax = kind ? a.r : a.l;
      const bx = kind ? b.r : b.l;
      return { key: `${from}-${to}`, kind, to, d: roundedPath([[ax, a.cy], [x, a.cy], [x, b.cy], [bx, b.cy]], 10) };
    });
  }
  return edges(spec).map(([from, to, kind]) => {
    const a = box(from);
    const b = box(to);
    let d;
    if (kind === "flag") d = `M${a.cx} ${a.b} C${a.cx} ${a.b + 70} ${b.cx} ${b.b + 70} ${b.cx} ${b.b}`;
    else if (kind === "loop") d = `M${a.cx} ${a.t} C${a.cx} ${a.t - 60} ${b.cx} ${b.t - 60} ${b.cx} ${b.t}`;
    else if ((from[0] === "a" && to[0] === "a" && Math.abs(a.cx - b.cx) < 20) || (from === "human" && to === "out")) d = `M${a.cx} ${a.b} L${b.cx} ${b.t}`;
    else {
      const m = (a.r + b.l) / 2;
      d = `M${a.r} ${a.cy} C${m} ${a.cy} ${m} ${b.cy} ${b.l} ${b.cy}`;
    }
    return { key: `${from}-${to}`, kind, to, d };
  });
}

// One orchestration flow (prototype orcHTML + runtime): controls, the five-column graph with its
// connection lines (1200px and up; stacked below, decision D2), shared memory and the run log.
// Runs once when 35% visible while `active`, again whenever `runSignal` changes (tab switch),
// on "Run it" and when the safety-flag box changes. Only the status chip is announced (D4).
// `cinematic` (homepage only, owner's brief, Dec 10, 2026) adds the animation layer: an idle hub before a run,
// drawn lines and pulses, typed text, artefact cards and the outcome pull-back, all fed by the run's own steps,
// with every pause `pace` times longer. Without it the flow is exactly as before.
export default function Orchestration({ slug, spec = orchestrations[slug], active = true, runSignal = 0, cinematic = false, pace = 1 }) {
  const [state, dispatch] = useReducer(reducer, { spec, cinematic }, initial);
  const [hubPlay, setHubPlay] = useState(false);
  const layerRef = useRef(null);
  const savedRef = useRef([]);
  const visibleRef = useRef(true);
  const waitersRef = useRef([]);
  const [flag, setFlag] = useState(false);
  const [lines, setLines] = useState([]);
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const logRef = useRef(null);
  const tokRef = useRef(null);
  const clockRef = useRef(null);
  const flagRef = useRef(false);
  const startedRef = useRef(false);
  const timersRef = useRef(new Set());
  const cinema = useCinema({ enabled: cinematic, gridRef, layerRef, spec, pace, scene: scenes[slug] });
  const { beat, setVisible } = cinema;

  const context = useCallback(
    (tok) => ({
      spec,
      flagOn: flagRef.current,
      alive: () => tokRef.current === tok,
      // Off screen, the homepage animation waits before its next step (and resumes where it stopped).
      sleep: (ms) =>
        new Promise((resolve) => window.setTimeout(resolve, window.matchMedia(REDUCED).matches ? REDUCED_PAUSE : ms * pace)).then(() =>
          visibleRef.current ? undefined : new Promise((resolve) => waitersRef.current.push(resolve)),
        ),
      ui: {
        reset: (mem) => {
          clockRef.current = createClock(window.matchMedia(REDUCED).matches);
          savedRef.current = [];
          beat({ type: "reset" });
          dispatch({ type: "reset", mem });
        },
        status: (text) => dispatch({ type: "status", text }),
        act: (key) => {
          dispatch({ type: "act", key });
          beat({ type: "act", key });
        },
        fin: (key) => {
          dispatch({ type: "fin", key });
          beat({ type: "fin", key, saved: savedRef.current });
        },
        idle: (key) => dispatch({ type: "idle", key }),
        wait: (on) => {
          dispatch({ type: "wait", on });
          beat({ type: "wait", on });
        },
        warn: (on) => {
          dispatch({ type: "warn", on });
          beat({ type: "warn", on });
        },
        lit: (from, to) => {
          dispatch({ type: "lit", key: `${from}-${to}` });
          beat({ type: "lit", from, to });
        },
        check: (i, s) => dispatch({ type: "check", i, state: s }),
        log: (who, text, kind) => dispatch({ type: "log", entry: { time: clockRef.current(), who, text, kind } }),
        memory: (text) => {
          if (!savedRef.current.includes(text)) savedRef.current = [...savedRef.current, text];
          dispatch({ type: "memory", raw: text, text: fill(T.labels.memorySaved, { mem: text }) });
          beat({ type: "memory", mem: text });
          // Prototype memFlash: highlighted for 900ms
          const id = window.setTimeout(() => {
            timersRef.current.delete(id);
            dispatch({ type: "memOff" });
          }, PAUSE.agent);
          timersRef.current.add(id);
        },
        buttons: (on) => dispatch({ type: "buttons", on }),
      },
    }),
    [spec, pace, beat],
  );

  // intro (homepage animation): "view" holds the idle hub a moment before the first run; "tab" first assembles
  // the new tab's hub. A manual run starts at once.
  const start = useCallback(
    (intro) => {
      const tok = {};
      tokRef.current = tok;
      startedRef.current = true;
      const c = context(tok);
      if (!cinematic || !intro) {
        run(c);
        return;
      }
      if (intro === "tab") {
        beat({ type: "hub" });
        dispatch({ type: "hub", mem: memoryIntro(spec) });
        setHubPlay(true);
      }
      c.sleep(intro === "tab" ? 1000 : 500).then(() => {
        if (c.alive()) run(c);
      });
    },
    [context, cinematic, beat, spec],
  );

  const choose = (action) => {
    if (!state.buttons) return;
    beat({ type: "decide", action, note: NOTE });
    decide(context(tokRef.current), action);
  };

  // After the idle hub the nodes enter from blur.
  const hubRef = useRef(state.hub);
  useEffect(() => {
    if (hubRef.current && !state.hub) beat({ type: "reveal" });
    hubRef.current = state.hub;
  }, [state.hub, beat]);

  // Homepage animation: pause everything off screen; resume the run and its animations on return.
  useEffect(() => {
    if (!cinematic) return undefined;
    const root = rootRef.current;
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      root.toggleAttribute("data-offscreen", !entry.isIntersecting);
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) {
        waitersRef.current.forEach((resolve) => resolve());
        waitersRef.current = [];
      }
    });
    io.observe(root);
    return () => io.disconnect();
  }, [cinematic, setVisible]);

  // Stop any run when the panel is hidden or removed.
  useEffect(() => {
    if (!active) tokRef.current = null;
  }, [active]);
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      tokRef.current = null;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // First run when 35% visible (prototype orcObs); tab switches run again (prototype twStage click).
  useEffect(() => {
    if (!active || startedRef.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          io.disconnect();
          start("view");
        }
      },
      { threshold: 0.35 },
    );
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, [active, start]);
  // A tab switch shows a fresh flow (prototype rebuilds the stage): flag box cleared, then it runs.
  useEffect(() => {
    if (!runSignal) return undefined;
    const id = window.setTimeout(() => {
      flagRef.current = false;
      setFlag(false);
      start("tab");
    }, 30);
    return () => window.clearTimeout(id);
  }, [runSignal, start]);

  // Connection lines: measured from the node boxes, redrawn whenever the graph or a node resizes.
  useEffect(() => {
    const grid = gridRef.current;
    const wide = window.matchMedia(WIDE);
    const draw = () => setLines(grid.offsetWidth && (wide.matches || cinematic) ? paths(grid, spec, wide.matches) : []);
    const ro = new ResizeObserver(draw);
    ro.observe(grid);
    grid.querySelectorAll("[data-n]").forEach((n) => ro.observe(n));
    wide.addEventListener("change", draw);
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", draw);
    };
  }, [spec, cinematic]);

  // Keep the newest log line in view (scrolls the list only, never the page).
  useEffect(() => {
    const list = logRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [state.log.length]);

  // Node classes plus a data-state mirror of the prototype's state classes (act, done, wait, warn).
  const STATES = ["act", "done", "wait", "warn"];
  const nodeProps = (key, base) => {
    const n = state.nodes[key] || {};
    const on = STATES.filter((k) => n[k]);
    return { "data-n": key, "data-state": on.join(" ") || undefined, className: [styles.node, base, ...on.map((k) => styles[k])].filter(Boolean).join(" ") };
  };
  const L = T.labels;
  const cine = cinematic;
  const running = cine && !state.empty && !state.hub;
  const playing = (key) => running && !!(state.nodes[key]?.act || state.nodes[key]?.done);
  const sageNode = state.nodes.sage || {};
  // The check being worked on shows a spinner (homepage animation).
  const nextCheck = running && sageNode.act && !sageNode.warn ? spec.checks.findIndex((_, i) => !state.checks[i]) : -1;
  const hubTools = [...new Set([...spec.ctx, ...spec.ag.flatMap((g) => g.tools)])];
  const edgeClass = (p) => {
    if (!cine) return [styles.ed, p.kind && styles[p.kind], state.lit[p.key] && styles.lit].filter(Boolean).join(" ");
    return [styles.edBase, p.kind && styles.edSide].filter(Boolean).join(" ");
  };
  const drawClass = (p) => {
    const to = state.nodes[p.to] || {};
    const done = !p.kind && to.done && !to.act && !to.wait;
    return [styles.edDraw, p.kind && styles[`draw_${p.kind}`], done && styles.edDone].filter(Boolean).join(" ");
  };

  return (
    <div ref={rootRef} className={[styles.orc, cine && styles.cine, running && styles.running, state.hub && styles.hubOn].filter(Boolean).join(" ")} data-orc={slug}>
      <div className={styles.bar}>
        <Button variant="small" onClick={start}>
          {T.run}
        </Button>
        <label className={styles.flag}>
          <input
            type="checkbox"
            checked={flag}
            onChange={(e) => {
              flagRef.current = e.target.checked;
              setFlag(e.target.checked);
              start();
            }}
          />
          {T.flagToggle}
        </label>
        <span className={styles.statusWrap} role="status" aria-live="polite">
          <Badge key={cine ? state.status : undefined} className={[styles.status, cine && styles.statusSwap].filter(Boolean).join(" ")}>{state.status}</Badge>
        </span>
      </div>

      <div ref={gridRef} className={styles.grid}>
        <svg className={styles.svg} aria-hidden="true">
          {lines.map((p) => (
            <path key={p.key} d={p.d} className={edgeClass(p)} data-edge={cine ? p.key : undefined} data-kind={cine ? p.kind : undefined} />
          ))}
          {cine
            ? lines.filter((p) => state.lit[p.key]).map((p) => <path key={`${p.key}-${state.run}`} d={p.d} pathLength="1" className={drawClass(p)} />)
            : null}
        </svg>
        {cine ? <Hub tools={hubTools} label={L.orchestrator} task={L.orchestratorTask} on={state.hub} play={hubPlay} /> : null}
        {cine ? <div ref={layerRef} className={motion.layer} aria-hidden="true" /> : null}

        <div className={styles.col}>
          <div {...nodeProps("trig")}>
            <span className={styles.olb}>{L.trigger}</span>
            <b>{cine ? <Typewriter key={state.run} text={spec.trig} play={playing("trig")} delay={triggerDelay[slug] ?? 0} /> : spec.trig}</b>
          </div>
          <div {...nodeProps("ctx")}>
            <span className={styles.olb}>{L.context}</span>
            <span className={styles.tools}>
              {spec.ctx.map((c) => (
                <span key={c} className={styles.tool} data-tool="">
                  {c}
                </span>
              ))}
            </span>
          </div>
        </div>

        <div className={styles.col}>
          <div {...nodeProps("orch", styles.dark)}>
            <span className={styles.olb}>{L.orchestrator}</span>
            <b>{L.orchestratorTask}</b>
            <p>{cine ? <PlanLine key={state.run} text={spec.plan} play={playing("orch")} /> : spec.plan}</p>
          </div>
        </div>

        <div className={styles.col}>
          {spec.ag.map((g, i) => {
            const a = agentById(g.id);
            const [w, h] = agentImageSize[a.id].still;
            return (
              <div key={g.id} {...nodeProps(`ag${i}`)}>
                <span className={styles.oh}>
                  <span className={styles.av} style={{ background: `var(--tint-${a.tint})` }}>
                    <Image src={a.image} alt="" width={w} height={h} unoptimized />
                  </span>
                  <span className={styles.who}>
                    <span className={styles.olb}>{a.name}</span>
                    <b>{g.t}</b>
                  </span>
                </span>
                <span className={styles.tools}>
                  {g.tools.map((t) => (
                    <span key={t} className={styles.tool} data-tool="">
                      {t}
                    </span>
                  ))}
                </span>
              </div>
            );
          })}
        </div>

        <div className={styles.col}>
          <div {...nodeProps("sage")}>
            <span className={styles.olb}>{L.sage}</span>
            <ul className={styles.chk}>
              {spec.checks.map((c, i) => (
                <li key={c} className={[state.checks[i] && styles[state.checks[i]], i === nextCheck && styles.spin].filter(Boolean).join(" ") || undefined} data-state={state.checks[i] || undefined}>
                  <i aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            {cine && sageNode.warn ? (
              <span className={styles.banner} aria-hidden="true">
                ⚠ {spec.flag[1]}
              </span>
            ) : null}
          </div>
        </div>

        <div className={styles.col}>
          <div {...nodeProps("human", styles.human)}>
            <span className={styles.olb}>{fill(L.human, { who: spec.who })}</span>
            <b>{spec.ask}</b>
            <span className={styles.hbtns}>
              <Button variant="small" className={[styles.go, cine && state.buttons && styles.invite].filter(Boolean).join(" ")} disabled={!state.buttons} onClick={() => choose("approve")}>
                {T.actions.approve}
              </Button>
              <Button variant="small" disabled={!state.buttons} onClick={() => choose("edit")}>
                {T.actions.edit}
              </Button>
              <Button variant="small" disabled={!state.buttons} onClick={() => choose("reject")}>
                {T.actions.reject}
              </Button>
            </span>
          </div>
          <div {...nodeProps("out", styles.dark)}>
            <span className={styles.olb}>{L.outcome}</span>
            <b>{spec.out}</b>
          </div>
        </div>

        <div data-n="mem" className={`${styles.mem} ${state.memAct ? styles.memAct : ""}`.trim()}>
          <span className={styles.olb}>{L.memory}</span>
          <span>{state.mem}</span>
          {cine ? (
            <span className={styles.memChips} data-memchips="" aria-hidden="true">
              {state.saved.map((m) => (
                <span key={m} className={styles.memChip} data-memchip="">
                  {m}
                </span>
              ))}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.log}>
        <span className={styles.olb}>{L.log}</span>
        <ol ref={logRef} aria-live={cine ? "polite" : undefined}>
          {state.empty ? (
            <li className={styles.empty}>{L.logEmpty}</li>
          ) : (
            state.log.map((e, i) => (
              <li key={i} className={e.kind ? styles[`log_${e.kind}`] : undefined}>
                <time>{e.time}</time>
                <b>{e.who}</b> {e.text}
              </li>
            ))
          )}
        </ol>
      </div>
    </div>
  );
}
