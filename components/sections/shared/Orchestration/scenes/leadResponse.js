// Lead response, "an enquiry lands" (owner's brief, Dec 10, 2026). Extra beats on top of the shared ones.
// No text is added: the form card is blank bars, and the chip that pulses is the one named in the outcome.
export const leadResponse = {
  // Trigger: a blank form card slides in from the left edge and docks into the Trigger node.
  act(e, { node, box, el, spawn, remove, animate, styles: s }) {
    if (e.key !== "trig") return;
    const n = node("trig");
    if (!n) return;
    const b = box(n);
    const form = el("span", s.form);
    form.append(el("i"), el("i"), el("i"), el("i", s.formBtn));
    spawn(form, b.l + 12, b.t + 8);
    const a = animate(form, [
      { opacity: 0, transform: `translateX(${-(b.l + 140)}px) rotate(-4deg)` },
      { opacity: 1, transform: "translateX(-24px) rotate(-2deg)", offset: 0.55 },
      { opacity: 1, transform: "translateX(0) scale(0.96)", offset: 0.75 },
      { opacity: 0, transform: "translateX(6px) scale(0.6)" },
    ], { duration: 900, fill: "both" });
    a.finished.then(() => remove(form), () => remove(form));
  },
  // Outcome: the tool chip named in the outcome ("… logged in HubSpot") pulses once.
  fin(e, { grid, spec, animate, SPRING }) {
    if (e.key !== "out") return;
    grid.querySelectorAll("[data-tool]").forEach((t) => {
      if (!spec.out.includes(t.textContent)) return;
      animate(t, [{ transform: "scale(1)" }, { transform: "scale(1.18)", color: "var(--color-accent)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 700, delay: 250, easing: SPRING, fill: "none" });
    });
  },
};
