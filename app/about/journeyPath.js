// Pure geometry for the About "Five ways we help" road. It turns the measured CSS road (straight
// stretches and bends) into one SVG centre line, so every layer follows exactly the same shape.
// All numbers are pixels relative to the road's own top left corner. No DOM access here.

// steps: [{ track: box, bend: box | null, mascotX }], box = { left, right, top, bottom, width, height }.
// Returns the path, the road width, the rounded ends, the y span used for scrolling and, for every
// step, the length along the path at which the road reaches its mascot.
export function journeyPath(steps) {
  const first = steps[0].track;
  const last = steps[steps.length - 1].track;
  if (!steps[0].bend) return straightPath(steps, first, last);

  const road = first.height;
  const half = road / 2;
  let length = 0;
  let x = first.left;
  let y = first.top + half;
  let d = `M${x} ${y}`;
  const marks = [];

  steps.forEach(({ track, bend, mascotX }, i) => {
    const start = length;
    const startX = x;
    if (!bend) {
      // The last stretch ends in the rounded cap.
      const end = track.right - half;
      length += Math.abs(end - x);
      d += ` H${end}`;
      marks[i] = start + Math.min(length - start, Math.abs(mascotX - startX));
      x = end;
      return;
    }
    const toRight = i % 2 === 0;
    // The same corner radius the browser gives the CSS border (it scales down on short steps).
    const outer = Math.min(bend.width, bend.height / 2);
    const radius = outer - half;
    const edge = toRight ? bend.right : bend.left;
    const turnX = toRight ? edge - outer : edge + outer;
    const sideX = toRight ? edge - half : edge + half;
    const nextY = bend.bottom - half;
    const sweep = toRight ? 1 : 0;
    const straight = Math.abs(turnX - x);
    const side = Math.max(0, nextY - y - 2 * radius);
    length += straight + side + Math.PI * radius;
    d += ` H${turnX} A${radius} ${radius} 0 0 ${sweep} ${sideX} ${y + radius} V${nextY - radius} A${radius} ${radius} 0 0 ${sweep} ${turnX} ${nextY}`;
    marks[i] = start + Math.min(straight, Math.abs(mascotX - startX));
    x = turnX;
    y = nextY;
  });

  return { d, length, road, marks, caps: [{ x, y, end: true }], fromY: first.top + half, toY: y };
}

// Phones: one straight vertical road with both ends rounded.
function straightPath(steps, first, last) {
  const road = first.width;
  const half = road / 2;
  const x = first.left + half;
  const fromY = first.top + half;
  const toY = last.bottom - half;
  const length = toY - fromY;
  const marks = steps.map(({ track }) => Math.max(0, Math.min(length, track.top + 40 - fromY)));
  return { d: `M${x} ${fromY} V${toY}`, length, road, marks, caps: [{ x, y: fromY, end: false }, { x, y: toY, end: true }], fromY, toY };
}
