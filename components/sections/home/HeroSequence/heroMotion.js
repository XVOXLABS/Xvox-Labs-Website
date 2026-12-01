// Pure maths for the homepage hero sequence, ported unchanged from the prototype
// (index.html: eio, eout, seqTick, the final seqApply). No DOM access here.

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Cubic ease-in-out and ease-out (prototype eio / eout).
export const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eout = (t) => 1 - Math.pow(1 - t, 3);

// Scroll smoothing (prototype seqTick): each frame moves 14% towards the target; stop when close.
export const SMOOTHING = 0.14;
export const SETTLE = 0.0004;
// Sequence counts as finished (hover/focus tags on) past this progress.
export const DONE_AT = 0.97;

// Start tilt of the five agents, in order.
export const START_ROTATION = [-3, 2, 0, 4, -2];

// Progress p (0-1 through the pinned section) to the sequence phase q (0-0.5).
export const phase = (p) => clamp(p / 0.85) * 0.5;

// Phone row (stage narrower than 600px): spacing between neighbouring agents as a share of one
// agent's width. The prototype's phone values (size 0.98 W / 2.35, gap 0.34 x size) made each agent
// 41.7% of the screen wide but only 14% apart, so every agent hid 60-70% of its neighbour (the
// middle ones almost vanished). 0.7 keeps the row exactly as wide (0.98 W, centred) but leaves about
// 70% of each agent visible, close to the tablet row (about 0.75). The CSS fallback in
// HeroSequence.module.css must use the same values.
export const PHONE_GAP_RATIO = 0.7;

// The starting row is drawn a little smaller than the prototype's (owner, Dec 1, 2026): agent size and
// spacing shrink together, so the row stays centred with the same overlap between neighbours.
export const ROW_SCALE = 0.78;
// Share of the spare height left above the heading on desktop and tablet (within limits), and above the
// whole group on phones. The CSS fallbacks in HeroSequence.module.css use matching values.
export const HERO_TOP_SHARE = 0.35;
export const HERO_TOP_MIN = 36;
export const HERO_TOP_MAX = 128;
export const PHONE_TOP_SHARE = 0.4;

// Agent size and spacing in the starting row (prototype S0 / gap), by stage width.
export function agentRow(width) {
  const narrow = width < 600;
  const row = width * 0.98 * ROW_SCALE;
  const size = narrow ? row / (1 + 4 * PHONE_GAP_RATIO) : Math.min(470 * ROW_SCALE, row / 4);
  const gap = narrow ? size * PHONE_GAP_RATIO : (row - size) / 4;
  return { narrow, size, gap };
}
