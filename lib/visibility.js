// How it works is hidden for now (owner, Dec 3, 2026). While false, no menu, footer link, button or back
// link leads to /how-it-works. The page, its route, content and styles are kept and still open by their
// address. Set to true to show every link again. The agent profiles under /how-it-works/agents/ are their
// own pages, so links to them stay.
export const HOW_IT_WORKS_VISIBLE = false;

const HOW_IT_WORKS = /^\/how-it-works\/?(?=$|[?#])/;

// Whether a link may be shown.
export const linkShown = (href = "") => HOW_IT_WORKS_VISIBLE || !HOW_IT_WORKS.test(href);
