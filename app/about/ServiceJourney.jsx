"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { about } from "@/data/about";
import { agents } from "@/data/agents";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { agentImageSize } from "@/lib/agentImages";
import { journeyPath } from "./journeyPath";
import styles from "./serviceJourney.module.css";
import shared from "./about.module.css";

const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Places each animated file exactly over its still image (measured from the files: the animations are
// framed a little differently and include a ground shadow). scale from the bottom centre, then x, y.
const ALIGN = {
  relay: [0.989, "2.1%", "-1.4%"],
  sage: [0.963, "0%", "-1.1%"],
  scout: [0.973, "-0.6%", "-1%"],
  quill: [0.966, "1%", "-1.7%"],
  beacon: [0.971, "-0.1%", "-1.6%"],
};

// The still mascot, with its looping animation laid over it once the road has reached it and while it is on
// screen. The animation is added only then (and removed off screen), and the still stays until it has loaded.
function Mascot({ agent, reached, motion }) {
  const [ref, inView] = useInView({ once: false, threshold: 0, rootMargin: "120px 0px" });
  const [loaded, setLoaded] = useState(false);
  const play = motion && reached && inView;
  const [w, h] = agentImageSize[agent.id].still;
  const [animW, animH] = agentImageSize[agent.id].anim;
  const [scale, x, y] = ALIGN[agent.id];

  if (!play && loaded) setLoaded(false);

  return (
    <span ref={ref} className={styles.mascot} data-reached={reached ? "true" : "false"} data-live={play && loaded ? "true" : "false"} aria-hidden="true">
      <Image className={styles.still} src={agent.image} alt="" width={w} height={h} sizes="(min-width: 810px) 110px, 64px" />
      {play ? (
        <Image
          className={styles.live}
          src={agent.animatedImage}
          alt=""
          width={animW}
          height={animH}
          unoptimized
          loading="eager"
          onLoad={() => setLoaded(true)}
          style={{ transform: `translate(${x}, ${y}) scale(${scale})` }}
        />
      ) : null}
    </span>
  );
}

// The five services along one winding road. Nothing of the road shows at first: scrolling draws it in black
// along its path (and takes it back when scrolling up). The orange dots travel along the drawn part only,
// and each mascot arrives with the road. With reduced motion the road is complete and nothing moves.
export default function ServiceJourney() {
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const svgRef = useRef(null);
  const capRef = useRef(null);
  const startRef = useRef(null);
  const maskId = `road-${useId().replace(/[^\w-]/g, "")}`;
  const scheduleRef = useRef(null);
  const geometry = useRef(null);
  const [road, setRoad] = useState(null);
  const [reached, setReached] = useState(0);
  const [flowRef, onScreen] = useInView({ once: false, threshold: 0 });
  const reduced = useReducedMotion();
  const { label, title, linkLabel, cards, all } = about.services;

  useEffect(() => {
    const wrap = wrapRef.current;
    const list = listRef.current;
    const steps = [...list.children];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let drawn = null;

    // Measure the CSS road and rebuild the shared path.
    const measure = () => {
      const origin = wrap.getBoundingClientRect();
      const local = (el) => {
        const r = el.getBoundingClientRect();
        if (!r.width) return null;
        return { left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top, width: r.width, height: r.height };
      };
      const next = journeyPath(
        steps.map((step) => {
          const mascot = step.querySelector("[data-reached]");
          // offsetLeft ignores the entrance transform, so the mascot's resting place is measured.
          return {
            track: local(step.querySelector(`.${styles.track}`)),
            bend: local(step.querySelector(`.${styles.bend}`)),
            mascotX: step.offsetLeft + mascot.offsetLeft + mascot.offsetWidth / 2,
          };
        }),
      );
      geometry.current = next;
      setRoad(next);
      schedule();
    };

    const apply = () => {
      frame = 0;
      const path = geometry.current;
      if (!path) return;
      let target = path.length;
      if (still.matches) {
        delete list.dataset.motion;
        drawn = target;
      } else {
        const vh = window.innerHeight;
        // The grey road ends where the scroll has reached: a reading line 70% down the screen.
        const line = vh * 0.7 - wrap.getBoundingClientRect().top;
        target = path.length * clamp((line - path.fromY) / (path.toY - path.fromY));
        // Light smoothing so wheel steps do not jump, quick enough to keep up with fast scrolling.
        drawn = drawn === null || Math.abs(target - drawn) < 0.6 ? target : drawn + (target - drawn) * 0.35;
        // Read every position first, then write, to keep one layout pass per frame.
        const tops = steps.map((step) => step.getBoundingClientRect().top);
        steps.forEach((step, i) => step.style.setProperty("--p", ease(clamp((vh * 0.96 - tops[i]) / (vh * 0.36))).toFixed(3)));
        list.dataset.motion = "on";
      }
      const svg = svgRef.current;
      if (svg) {
        // One length drives the black road and the mask over the dots. Past the end it overshoots a little,
        // so rounding cannot leave a gap.
        svg.style.setProperty("--drawn", `${drawn >= path.length ? drawn + 8 : drawn}px`);
        svg.style.visibility = drawn > 0.5 ? "visible" : "hidden";
      }
      if (startRef.current) startRef.current.style.opacity = drawn > 1 ? "1" : "0";
      if (capRef.current) capRef.current.style.opacity = drawn >= path.length - 1 ? "1" : "0";
      wrap.dataset.progress = (drawn / path.length).toFixed(3);
      setReached(still.matches ? path.marks.length : path.marks.filter((mark) => drawn > 1 && drawn >= mark - 4).length);
      if (drawn !== target) schedule();
    };

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(apply);
    }
    scheduleRef.current = schedule;

    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    still.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      still.removeEventListener("change", schedule);
    };
  }, []);

  // The new SVG elements need their reveal values as soon as they exist.
  useEffect(() => {
    if (road) scheduleRef.current();
  }, [road]);

  const endCap = road?.caps.find((cap) => cap.end);
  const startCap = road?.caps.find((cap) => !cap.end);

  return (
    <Section className={shared.following}>
      <SectionHeader layout="center" level={2} size="h2" eyebrow={<Category dot={false}>{label}</Category>} title={title} />
      <div ref={flowRef} className={styles.journey}>
        <div ref={wrapRef} className={styles.wrap} data-road={road ? "svg" : "css"} data-flow={!reduced && onScreen ? "true" : "false"}>
          {road ? (
            <svg ref={svgRef} className={styles.road} aria-hidden="true" focusable="false">
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <path className={styles.draw} stroke="#fff" d={road.d} strokeWidth={road.road} />
              </mask>
              <g className={styles.surface}>
                <path className={styles.draw} d={road.d} strokeWidth={road.road} />
                {startCap ? <circle ref={startRef} cx={startCap.x} cy={startCap.y} r={road.road / 2} /> : null}
                {endCap ? <circle ref={capRef} cx={endCap.x} cy={endCap.y} r={road.road / 2} /> : null}
              </g>
              <g mask={`url(#${maskId})`}>
                <path className={styles.dots} d={road.d} />
              </g>
            </svg>
          ) : null}
          <ol ref={listRef} className={styles.path} role="list">
            {cards.map((card, i) => {
              const agent = agents.find(({ id }) => id === card.agent);
              return (
                <li key={card.title} className={styles.step}>
                  <span className={styles.track} aria-hidden="true" />
                  <span className={styles.bend} aria-hidden="true" />
                  <Mascot agent={agent} reached={reduced || i < reached} motion={!reduced} />
                  <article className={styles.card}>
                    <div className={styles.inner}>
                      <span className={styles.agent}><Category color={agent.color}>{agent.name}</Category></span>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      <Link href={card.href} className={styles.link} aria-label={`${linkLabel} about ${card.title}`}>
                        <span>{linkLabel}</span><Arrow />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <Link href={all.href} className={styles.all}>
        <span>
          <strong>{all.title}</strong>
          <span>{all.description}</span>
        </span>
        <span className={styles.allArrow}><Arrow /></span>
      </Link>
    </Section>
  );
}
