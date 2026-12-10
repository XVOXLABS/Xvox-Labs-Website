"use client";

import { useCallback, useEffect, useRef } from "react";
import { agents } from "@/data/agents";
import { boxIn, samplePath } from "./geometry";
import styles from "./motion.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const agentName = (id) => agents.find((a) => a.id === id)?.name ?? "";

// The animation layer of the homepage orchestration (owner's brief, Dec 10, 2026). It never drives the run: the
// run engine's own steps arrive here as beats ({ type, ... }) and each beat plays its short animation. Everything
// it adds is decorative (aria-hidden layer), uses only text from the flow's data, animates transform, opacity and
// small blurs only, is cleared on every new run, pauses off screen and does nothing with reduced motion.
export function useCinema({ enabled, gridRef, layerRef, spec, pace = 1, scene }) {
  const anims = useRef(new Set());
  const spawned = useRef(new Set());
  const cards = useRef({});
  const visible = useRef(true);

  const reduced = () => window.matchMedia(REDUCED).matches;

  const track = useCallback((a) => {
    anims.current.add(a);
    const drop = () => anims.current.delete(a);
    a.finished.then(drop, drop);
    if (!visible.current) a.pause();
    return a;
  }, []);

  const clear = useCallback(() => {
    anims.current.forEach((a) => a.cancel());
    anims.current.clear();
    spawned.current.forEach((el) => el.remove());
    spawned.current.clear();
    cards.current = {};
  }, []);

  useEffect(() => clear, [clear]);

  const setVisible = useCallback((on) => {
    visible.current = on;
    anims.current.forEach((a) => (on ? a.play() : a.pause()));
  }, []);

  const beat = useCallback(
    (e) => {
      if (!enabled) return;
      if (e.type === "reset" || e.type === "hub") clear();
      const grid = gridRef.current;
      const layer = layerRef.current;
      if (!grid || !layer || reduced()) return;

      const animate = (el, frames, opts) => track(el.animate(frames, { easing: EASE, fill: "both", ...opts }));
      const node = (key) => grid.querySelector(`[data-n="${key}"]`);
      const box = (el) => boxIn(el, grid);
      const el = (tag, cls, text) => {
        const x = document.createElement(tag);
        if (cls) x.className = cls;
        if (text) x.textContent = text;
        return x;
      };
      const spawn = (child, x, y) => {
        child.style.left = `${x}px`;
        child.style.top = `${y}px`;
        layer.appendChild(child);
        spawned.current.add(child);
        return child;
      };
      const remove = (child) => {
        child.remove();
        spawned.current.delete(child);
      };
      const api = { grid, layer, node, box, el, spawn, remove, animate, pace, spec, styles, SPRING };

      switch (e.type) {
        // Nodes enter from blur after the idle hub (NodeReveal).
        case "reveal": {
          const order = ["trig", "ctx", "orch", ...spec.ag.map((_, i) => `ag${i}`), "sage", "human", "out", "mem"];
          order.forEach((k, i) => {
            const n = node(k);
            if (n) animate(n, [{ opacity: 0, transform: "scale(0.96)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 380, delay: i * 55, fill: "backwards" });
          });
          break;
        }
        // A pulse travels each handoff.
        case "lit": {
          const path = grid.querySelector(`[data-edge="${e.from}-${e.to}"]`);
          if (!path) break;
          const pts = samplePath(path);
          if (!pts.length) break;
          const kind = path.getAttribute("data-kind");
          const dot = spawn(el("span", [styles.pulse, kind && styles[`pulse_${kind}`]].filter(Boolean).join(" ")), 0, 0);
          const a = animate(dot, pts.map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), { duration: 650, easing: "ease-in-out", fill: "none" });
          a.finished.then(() => remove(dot), () => remove(dot));
          break;
        }
        case "act": {
          const n = node(e.key);
          if (!n) break;
          if (e.key === "ctx") {
            n.querySelectorAll("[data-tool]").forEach((t, i) => animate(t, [{ opacity: 0, transform: "scale(0.6)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 120 + i * 110, easing: SPRING, fill: "backwards" }));
          }
          if (e.key.startsWith("ag")) {
            const i = Number(e.key.slice(2));
            // Each tool is "found" in turn, then the agent's work appears as a small card beside it.
            n.querySelectorAll("[data-tool]").forEach((t, k) => brackets(api, t, (250 + k * 450) * pace));
            if (!cards.current[i]) cards.current[i] = artefact(api, n, spec.ag[i], i, 1000 * pace);
          }
          if (e.key === "out") animate(n, [{ opacity: 0, transform: "scale(1.12)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: SPRING, fill: "backwards" });
          break;
        }
        // An agent's card flies into shared memory.
        case "memory": {
          const i = spec.ag.findIndex((g) => g.mem === e.mem);
          const card = cards.current[i];
          const target = grid.querySelector("[data-memchips]");
          if (!card || !target) break;
          delete cards.current[i];
          const from = box(card);
          const to = box(target);
          const dx = to.r - 70 - from.cx;
          const dy = to.cy - from.cy;
          card.getAnimations().forEach((a) => a.cancel());
          const a = animate(card, [{ transform: `rotate(var(--tilt))`, opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) scale(0.4)`, opacity: 0 }], { duration: 620, easing: "cubic-bezier(0.5, 0, 0.2, 1)", fill: "forwards" });
          a.finished.then(() => remove(card), () => remove(card));
          break;
        }
        // The person's card rises; the flagged check shakes Sage's card.
        case "wait":
          if (e.on) animate(node("human"), [{ transform: "translateY(10px)" }, { transform: "translateY(-2px)" }], { duration: 480, fill: "none" });
          break;
        case "warn":
          if (e.on) animate(node("sage"), [{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }], { duration: 360, fill: "none" });
          break;
        // "Reject": the note pops out of the person's card and drifts up.
        case "decide":
          if (e.action === "reject" && e.note) {
            const h = box(node("human"));
            // Over the card's own buttons, which are disabled while it re-plans.
            const bubble = spawn(el("span", styles.note, e.note), h.l + 12, h.b - 52);
            const x = "0";
            const a = animate(bubble, [
              { opacity: 0, transform: `translate(${x}, 8px) scale(0.9)` },
              { opacity: 1, transform: `translate(${x}, 0) scale(1)`, offset: 0.15 },
              { opacity: 1, transform: `translate(${x}, -4px)`, offset: 0.8 },
              { opacity: 0, transform: `translate(${x}, -16px)` },
            ], { duration: 2000 * pace, fill: "forwards" });
            a.finished.then(() => remove(bubble), () => remove(bubble));
          }
          break;
        // Outcome: pull back slightly while the saved work floats around the result, then settle.
        case "fin":
          if (e.key === "out") pullBack(api, e.saved || []);
          // An agent that finishes without saving (the fix after a safety flag) puts its card away. A normal finish
          // saves in the same step, which flies the card first.
          if (e.key.startsWith("ag")) {
            const i = Number(e.key.slice(2));
            queueMicrotask(() => {
              const card = cards.current[i];
              if (!card) return;
              delete cards.current[i];
              const a = animate(card, [{ opacity: 1 }, { opacity: 0, transform: "translateY(6px) scale(0.94) rotate(var(--tilt))" }], { duration: 300, fill: "forwards" });
              a.finished.then(() => remove(card), () => remove(card));
            });
          }
          break;
        default:
      }
      scene?.[e.type]?.(e, api);
    },
    [enabled, gridRef, layerRef, spec, pace, scene, clear, track],
  );

  return { beat, setVisible };
}

// Four corner brackets close on a tool chip, which turns orange: "found it".
function brackets({ animate, spawn, remove, box, el, styles: s }, chip, delay) {
  const b = box(chip);
  const frame = spawn(el("span", s.brackets), b.l - 4, b.t - 4);
  frame.style.width = `${b.w + 8}px`;
  frame.style.height = `${b.h + 8}px`;
  const a = animate(frame, [
    { opacity: 0, transform: "scale(1.5)" },
    { opacity: 1, transform: "scale(1)", offset: 0.45 },
    { opacity: 1, transform: "scale(1)", offset: 0.8 },
    { opacity: 0, transform: "scale(1)" },
  ], { duration: 900, delay, fill: "both" });
  animate(chip, [{ color: "inherit" }, { color: "var(--color-accent)", offset: 0.4 }, { color: "var(--color-accent)", offset: 0.85 }, { color: "inherit" }], { duration: 900, delay, fill: "none" });
  a.finished.then(() => remove(frame), () => remove(frame));
}

// A small card with the agent's saved work (its memory name and first tool) and blank lines being written.
function artefact({ animate, spawn, box, el, styles: s }, n, g, i, delay) {
  const b = box(n);
  const card = el("span", s.card);
  card.style.setProperty("--tilt", `${i % 2 ? 3 : -3}deg`);
  card.append(el("span", s.cardKind, agentName(g.id)), el("b", null, g.mem));
  const bars = el("span", s.bars);
  bars.append(el("i"), el("i"), el("i", s.caretBar));
  card.append(bars, el("span", s.cardTool, g.tools[0]));
  spawn(card, Math.max(8, b.r - 132), b.b - 18);
  animate(card, [{ opacity: 0, transform: "translateY(10px) scale(0.92) rotate(var(--tilt))", filter: "blur(6px)" }, { opacity: 1, transform: "rotate(var(--tilt))", filter: "blur(0)" }], { duration: 420, delay, fill: "both" });
  return card;
}

function pullBack({ grid, node, box, el, spawn, remove, animate, styles: s }, saved) {
  const out = node("out");
  if (!out) return;
  const o = box(out);
  const chips = [...grid.querySelectorAll("[data-memchip]")];
  saved.forEach((mem, i) => {
    const from = chips.find((c) => c.textContent === mem);
    if (!from) return;
    const f = box(from);
    const card = spawn(el("span", `${s.card} ${s.cardFloat}`), f.l, f.t);
    card.append(el("b", null, mem));
    const tilt = i % 2 ? 5 : -5;
    // Around the outcome's top edge, fanned left and right like stickers.
    const w = from.offsetWidth + 24;
    const side = i % 2 ? 1 : -1;
    const x = side < 0 ? o.l - w * 0.55 - Math.floor(i / 2) * 24 : o.r - w * 0.45 + Math.floor(i / 2) * 24;
    // Kept inside the panel on narrow screens.
    const tx = Math.min(Math.max(4, x), grid.clientWidth - w - 4) - f.l;
    const ty = o.t - f.t - (side < 0 ? 26 : 40) - Math.floor(i / 2) * 30;
    const a = animate(card, [
      { opacity: 0, transform: "translate(0, 0) scale(0.6)" },
      { opacity: 1, transform: `translate(${tx}px, ${ty}px) rotate(${tilt}deg)`, offset: 0.3 },
      { opacity: 1, transform: `translate(${tx}px, ${ty - 6}px) rotate(${tilt}deg)`, offset: 0.75 },
      { opacity: 0, transform: "translate(0, 0) scale(0.6)" },
    ], { duration: 2100, delay: i * 90, fill: "both" });
    a.finished.then(() => remove(card), () => remove(card));
  });
  animate(grid, [{ transform: "scale(1)" }, { transform: "scale(0.97)", offset: 0.3 }, { transform: "scale(0.97)", offset: 0.75 }, { transform: "scale(1)" }], { duration: 2100, fill: "none" });
}
