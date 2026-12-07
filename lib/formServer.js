// Server only: the protections the website's form endpoints share with /api/contact (same-origin check, JSON
// answers without provider details, basic rate limit and the spam checks). Used by /api/forms and /api/careers.
export const WINDOW_MS = 10 * 60 * 1000;
export const MAX_PER_WINDOW = 5;
export const MIN_FILL_MS = 2000;

export const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// A browser sends Origin with this request; another site's origin is refused.
export function sameSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
}

// Basic rate limit kept in this server instance's memory only; it is not shared between instances.
export function createLimiter() {
  const recent = new Map();
  return (key) => {
    const now = Date.now();
    for (const [k, times] of recent) if (!times.some((t) => now - t < WINDOW_MS)) recent.delete(k);
    const times = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    if (times.length >= MAX_PER_WINDOW) return true;
    recent.set(key, [...times, now]);
    return false;
  };
}

export const clientAddress = (request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

// The hidden field stays empty and a person needs a moment to fill in a form.
export const looksAutomated = (reference, elapsed) => Boolean(reference) || !(Number(elapsed) >= MIN_FILL_MS);
