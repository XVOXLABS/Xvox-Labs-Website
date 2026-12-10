import { existsSync } from "node:fs";
import { join } from "node:path";

// Card pictures for solutions (server only). Most are the approved renders in public/images/solutions/<slug>.webp.
// Virtual try-on (owner, Dec 10, 2026): the owner supplies virtual-try-on.png. Until that file exists the card
// is left out of the /solutions hub and the department grid, and "More in" shows it with an empty picture area.
const supplied = { "virtual-try-on": "/images/solutions/virtual-try-on.png" };

export function solutionPicture(slug) {
  const src = supplied[slug];
  if (!src) return `/images/solutions/${slug}.webp`;
  return existsSync(join(process.cwd(), "public", src)) ? src : null;
}
