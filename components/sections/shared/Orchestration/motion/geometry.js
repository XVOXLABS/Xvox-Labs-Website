// Geometry helpers for the orchestration animation layer (owner's brief, Dec 10, 2026). No DOM writes.

// A path through right-angled points with rounded corners (radius r, clamped to half of each segment).
export function roundedPath(points, r = 12) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(nx - x, ny - y);
    const k = Math.min(r, inLen / 2, outLen / 2);
    if (!k) {
      d += ` L${x} ${y}`;
      continue;
    }
    const ax = x - ((x - px) / inLen) * k;
    const ay = y - ((y - py) / inLen) * k;
    const bx = x + ((nx - x) / outLen) * k;
    const by = y + ((ny - y) / outLen) * k;
    d += ` L${ax} ${ay} Q${x} ${y} ${bx} ${by}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx} ${ly}`;
}

// A node's box relative to a container element.
export function boxIn(el, container) {
  const R = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top, w: r.width, h: r.height, cx: (r.left + r.right) / 2 - R.left, cy: (r.top + r.bottom) / 2 - R.top };
}

// Evenly spaced points along an SVG path element, for a pulse that travels it.
export function samplePath(path, count = 24) {
  const len = path.getTotalLength();
  if (!len) return [];
  return Array.from({ length: count + 1 }, (_, i) => {
    const p = path.getPointAtLength((len * i) / count);
    return [p.x, p.y];
  });
}
