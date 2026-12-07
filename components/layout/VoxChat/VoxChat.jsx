"use client";

import { MessageSquarePlus } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { vox } from "@/data/agents";
import { askVox, voxChat } from "@/data/site";
import { solutions } from "@/data/solutions";
import { flow, greeting, keymap, questions } from "@/data/vox";
import Dialog from "@/components/ui/Dialog/Dialog";
import useReducedMotion from "@/hooks/useReducedMotion";
import { OPEN_VOX_EVENT, openContact } from "@/lib/actions";
import { focusIsLost, restoreFocusIfLost } from "@/lib/focus";
import { answer, knows, looksLikeQuestion } from "@/lib/voxKnowledge";
import { Answer, QuickReplies, Report } from "./VoxParts";
import styles from "./VoxChat.module.css";

const t = (match) => voxChat.find((b) => b.text === match)?.text;
const STAGES = ["Chat", "Plan"].map(t);
const KEYS = keymap.map((k) => [new RegExp(k.pattern, k.flags), k.solution]);
const bySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
// Prototype render(): the chat is closed on a route change at 560px and below; on wider screens it stays open.
const NARROW = "(max-width: 560px)";

const fresh = () => ({ phase: "chat", mode: "ai", step: 0, answers: {}, transcript: [], topic: null });

// The solution or service page the visitor is on, so "how does it work?" can refer to it.
function pageTopic(pathname) {
  const solution = pathname.match(/^\/solutions\/([^/]+)$/)?.[1];
  if (solution && bySlug[solution]) return { kind: "solution", id: solution };
  const area = pathname.match(/^\/services\/([^/]+)$/)?.[1];
  return area ? { kind: "area", id: area } : null;
}

// Prototype localReport: match everything the visitor said against the keymap, up to three solutions.
function localReport(transcript) {
  const all = transcript.filter((m) => m.role === "user" && !m.qa).map((m) => m.content).join(" . ");
  let slugs = [];
  KEYS.forEach(([re, slug]) => {
    if (re.test(all) && !slugs.includes(slug)) slugs.push(slug);
  });
  if (!slugs.length) slugs = [flow.report.fallback];
  slugs = slugs.slice(0, flow.report.maxSolutions);
  return {
    summary: flow.report.summary,
    problems: slugs.map((s) => bySlug[s].pain),
    solutions: slugs.map((s) => ({ slug: s, why: bySlug[s].with[0] })),
    automationNote: flow.report.automationNote,
  };
}

// Vox assistant: floating "Ask Vox" launcher (with the one-time scroll nudge) and the guided
// conversation from the prototype: Chat (5 questions) → Plan (report). Booking opens the contact popup.
// AI replies are Phase 8: as in the prototype without AI, the first answer switches Vox to guided questions.
// Frontend only: nothing in the chat is sent or stored.
export default function VoxChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wasOpen = useRef(false);
  const lastPath = useRef(pathname);
  const toLauncher = useRef(false);
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    if (open && window.matchMedia(NARROW).matches) setOpen(false);
  }
  const [nudge, setNudge] = useState(false);
  const [nudged, setNudged] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [launcherOverlap, setLauncherOverlap] = useState(false);
  const serviceCategory = pathname.startsWith("/services/");
  const [msgs, setMsgs] = useState([]);
  const [stage, setStage] = useState(0);
  const [guided, setGuided] = useState(false);
  const [inputOn, setInputOn] = useState(true);
  const [placeholder, setPlaceholder] = useState(flow.answerPlaceholder);
  const [draft, setDraft] = useState("");
  const reduce = useReducedMotion();
  const chat = useRef(fresh());
  const timers = useRef([]);
  const nextId = useRef(0);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);

  const push = (m) => {
    nextId.current += 1;
    const id = nextId.current;
    setMsgs((list) => [...list, { ...m, id }]);
    return id;
  };
  const drop = (id) => setMsgs((list) => list.filter((m) => m.id !== id));
  const patch = (id, p) => setMsgs((list) => list.map((m) => (m.id === id ? { ...m, ...p } : m)));
  const later = (fn, ms) => timers.current.push(window.setTimeout(fn, reduce ? 0 : ms));

  const startChat = () => {
    setStage(0);
    setInputOn(true);
    setPlaceholder(flow.answerPlaceholder);
    setGuided(false);
    push({ kind: "vox", text: greeting });
    push({ kind: "quick", options: questions[0].options, multi: 0 });
  };

  const scriptAsk = () => {
    const q = questions[chat.current.step];
    push({ kind: "vox", text: q.question });
    push({ kind: "quick", options: q.options, multi: q.multi || 0 });
  };

  // fromButton: the visitor chose "Build my plan" after asking questions, so earlier questions are not intake answers.
  const switchToScript = (fromButton = false) => {
    const c = chat.current;
    c.mode = "script";
    setGuided(true);
    if (!fromButton) push({ kind: "note", text: flow.switchNote });
    const users = fromButton ? [] : c.transcript.filter((m) => m.role === "user" && !m.qa);
    c.step = 0;
    c.answers = {};
    if (users.length) {
      c.answers.biz = users[0].content;
      c.step = 1;
    }
    scriptAsk();
  };

  const makeReport = () => {
    const c = chat.current;
    c.phase = "report";
    setStage(1);
    setInputOn(false);
    setPlaceholder(flow.planPlaceholder);
    const id = push({ kind: "typing", text: flow.building });
    later(() => {
      drop(id);
      push({ kind: "report", report: localReport(c.transcript) });
    }, flow.delays.report);
  };

  const scriptNext = (text) => {
    const c = chat.current;
    c.answers[questions[c.step].key] = text;
    c.step += 1;
    if (c.step < questions.length) later(scriptAsk, flow.delays.question);
    else {
      push({ kind: "vox", text: flow.enough });
      makeReport();
    }
  };

  // Questions about our solutions and services are answered from the site's own records (lib/voxKnowledge.js).
  const reply = (text, resume) => {
    const c = chat.current;
    const res = answer(text, c.topic, pageTopic(pathname));
    c.topic = res.context ?? null;
    const id = push({ kind: "typing", text: "" });
    later(() => {
      drop(id);
      push({ kind: "answer", text: res.text, links: res.links ?? [], contact: Boolean(res.contact), plan: c.mode === "ai" });
      if (resume) resume();
    }, flow.delays.question);
  };

  const userSays = (text, quick = false) => {
    const c = chat.current;
    push({ kind: "me", text });
    const hint = pageTopic(pathname);
    const asks = c.phase === "chat" && !quick && (c.mode === "ai"
      ? looksLikeQuestion(text) || knows(text, c.topic, hint)
      : looksLikeQuestion(text) && knows(text, c.topic, hint));
    c.transcript.push({ role: "user", content: text.slice(0, 1500), qa: asks });
    if (c.phase !== "chat") {
      push({ kind: "vox", text: flow.afterChat });
      return;
    }
    if (asks) {
      reply(text, c.mode === "script" ? scriptAsk : null);
      return;
    }
    // Phase 8 adds real AI replies here; until then Vox runs the prototype's guided fallback.
    if (c.mode === "script") scriptNext(text);
    else switchToScript();
  };

  const reset = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current.length = 0;
    chat.current = fresh();
    setMsgs([]);
    setDraft("");
    if (inputRef.current) inputRef.current.style.height = "";
    startChat();
  };

  // Header button: a fresh conversation, ready for the first answer.
  const newConversation = () => {
    reset();
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const openChat = (fromLauncher = false) => {
    toLauncher.current = fromLauncher;
    setNudged(true);
    setNudge(false);
    setOpen(true);
    if (!msgs.length) startChat();
    window.setTimeout(() => {
      if (inputRef.current && !inputRef.current.disabled) inputRef.current.focus();
    }, 300);
  };
  const close = () => setOpen(false);
  // "Book a discovery call" leaves the chat and opens the site's contact popup.
  const bookCall = () => {
    toLauncher.current = true;
    close();
    window.setTimeout(openContact, 0);
  };
  // A link inside the chat closes it and may leave the page, so focus goes to the launcher, which stays.
  const closeForLink = () => {
    toLauncher.current = true;
    close();
  };

  // Focus after the chat closes. The launcher is removed while the chat is open, so the dialog cannot
  // return focus to it; that happens here, once it is back. An in-page opener keeps the native return.
  // If the opener is gone: the launcher after a manual close, the page content after a navigation.
  useEffect(() => {
    const navigated = lastPath.current !== pathname;
    lastPath.current = pathname;
    const closed = wasOpen.current && !open;
    wasOpen.current = open;
    if (!closed) return undefined;
    if (toLauncher.current) launcherRef.current?.focus({ preventScroll: true });
    const id = window.setTimeout(() => {
      if (!navigated && focusIsLost()) launcherRef.current?.focus({ preventScroll: true });
      restoreFocusIfLost();
    }, 60);
    return () => window.clearTimeout(id);
  }, [open, pathname]);

  const onOpenEvent = useEffectEvent(openChat);
  useEffect(() => {
    const onOpen = () => onOpenEvent();
    window.addEventListener(OPEN_VOX_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_VOX_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((id) => window.clearTimeout(id));
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [msgs]);

  // Track whether the site footer is on screen. Only the phone CSS uses this: the floating button
  // steps aside while the footer is visible (the footer has its own Vox entry points).
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const launcher = launcherRef.current;
    if ((pathname !== "/" && !serviceCategory) || !launcher) return undefined;
    const phones = window.matchMedia("(max-width: 809px)");
    let observer;

    const observeCorner = () => {
      observer?.disconnect();
      if (serviceCategory ? phones.matches : !phones.matches) return;
      const targets = document.querySelectorAll(serviceCategory
        ? ":is(main, footer) :is(h1,h2,h3,h4,h5,p,a,button,li,summary)"
        : "main [data-agent-target]");
      if (!targets.length) return;
      // Observe only the launcher's fixed footprint. Its size stays readable while hidden.
      const { right, bottom } = getComputedStyle(launcher);
      const insetRight = parseFloat(right);
      const insetBottom = parseFloat(bottom);
      const top = document.documentElement.clientHeight - insetBottom - launcher.offsetHeight;
      const left = document.documentElement.clientWidth - insetRight - launcher.offsetWidth;
      const rootMargin = `${-top}px ${-insetRight}px ${-insetBottom}px ${-left}px`;
      const covered = new Set();
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) covered.add(target);
          else covered.delete(target);
        }
        setLauncherOverlap(covered.size > 0);
      }, { rootMargin });
      targets.forEach((target) => observer.observe(target));
    };

    observeCorner();
    window.addEventListener("resize", observeCorner);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeCorner);
    };
  }, [open, pathname, serviceCategory]);

  // Prototype: show the nudge once, after scrolling past 900px, if the chat was never opened.
  // The automatic bubble is wider than the Services launcher and would cover its content.
  useEffect(() => {
    if (nudged || serviceCategory) return undefined;
    const onScroll = () => {
      if (window.scrollY > askVox.nudgeAfterScrollY) {
        setNudged(true);
        setNudge(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [nudged, serviceCategory]);

  useEffect(() => {
    if (!nudge) return undefined;
    const id = window.setTimeout(() => setNudge(false), askVox.nudgeDurationMs);
    return () => window.clearTimeout(id);
  }, [nudge]);

  const submit = (e) => {
    e.preventDefault();
    const v = draft.trim();
    if (!inputOn || !v) return;
    setDraft("");
    if (inputRef.current) inputRef.current.style.height = "";
    setMsgs((list) => list.filter((m) => m.kind !== "quick"));
    userSays(v);
  };

  const renderMsg = (m) => {
    switch (m.kind) {
      case "me":
        return <p className={`${styles.message} ${styles.me}`}>{m.text}</p>;
      case "note":
        return <p className={styles.note}>{m.text}</p>;
      case "typing":
        return (
          <p className={styles.message}>
            <span className={styles.typing} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>{" "}
            {m.text}
          </p>
        );
      case "quick":
        return (
          <QuickReplies
            options={m.options}
            multi={m.multi}
            onPick={(text) => {
              drop(m.id);
              userSays(text, true);
            }}
          />
        );
      case "report":
        return <Report report={m.report} onBook={bookCall} onNavigate={closeForLink} />;
      case "answer":
        return <Answer answer={m} onBook={bookCall} onNavigate={closeForLink} onPlan={m.plan ? () => { setMsgs((list) => list.map((x) => (x.id === m.id ? { ...x, plan: false } : x))); switchToScript(true); } : undefined} />;
      default:
        return <p className={styles.message}>{m.text}</p>;
    }
  };

  return (
    <>
      {!open ? (
        <button
          ref={launcherRef}
          type="button"
          className={styles.fab}
          onClick={() => openChat(true)}
          data-footer={footerInView ? "in" : "out"}
          data-agent-overlap={pathname === "/" && launcherOverlap ? "true" : undefined}
          data-service-overlap={serviceCategory && launcherOverlap ? "true" : undefined}
        >
          <Image src={vox.image} alt="" width={38} height={38} className={styles.face} />
          <span className={styles.label}>{askVox.label}</span>
          <span className={styles.dot} aria-hidden="true" />
          {nudge && !serviceCategory ? <span className={styles.nudge} aria-hidden="true">{askVox.nudge}</span> : null}
        </button>
      ) : null}

      <Dialog open={open} onClose={close} labelledBy="vox-title" placement="sheet" className={styles.dialog}>
        <div className={styles.head}>
          <Image src={vox.image} alt="" width={36} height={36} className={styles.face} />
          <div className={styles.who}>
            <b id="vox-title">{t("Vox")}</b>
            <small>
              <span className={styles.dot} aria-hidden="true" /> {guided ? flow.guidedLabel : flow.aiLabel}
            </small>
          </div>
          <button type="button" className={styles.icon} aria-label="New conversation" title="New conversation" onClick={newConversation}>
            <MessageSquarePlus size={16} strokeWidth={2} aria-hidden="true" focusable="false" />
          </button>
          <button type="button" className={styles.icon} aria-label="Close assistant" onClick={close}>
            {t("✕")}
          </button>
        </div>

        <ol className={styles.stages} aria-label="Progress">
          {STAGES.map((label, i) => (
            <li key={label} data-active={i <= stage ? "true" : "false"} aria-current={i === stage ? "step" : undefined}>
              {label}
            </li>
          ))}
        </ol>

        <div ref={bodyRef} className={styles.body} aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={styles.row} data-kind={m.kind}>
              {renderMsg(m)}
            </div>
          ))}
        </div>

        <form className={styles.form} onSubmit={submit}>
          <label htmlFor="vox-input" className="sr-only">
            {t("Message Vox")}
          </label>
          <textarea
            ref={inputRef}
            id="vox-input"
            rows={1}
            value={draft}
            placeholder={placeholder}
            className={styles.input}
            disabled={!inputOn}
            onChange={(e) => setDraft(e.target.value)}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "";
              el.style.height = `${Math.min(120, el.scrollHeight)}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
            }}
          />
          <button type="submit" className={styles.send} disabled={!inputOn}>
            {t("Send")}
          </button>
        </form>
      </Dialog>
    </>
  );
}
