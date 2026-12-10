// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).

export const askVox = {
  "label": "Ask Vox",
  "ariaLabel": "Open the Vox assistant",
  "nudge": "Not sure where to start? I can map it out in two minutes.",
  "nudgeAfterScrollY": 900,
  "nudgeDurationMs": 7000
};

export const cartFilled = {
  "remove": "Remove",
  "upsellTitle": "Need it installed?",
  "upsellText": "We can set any of these up in your tools.",
  "upsellLink": {
    "label": "Book a call",
    "href": "/book",
    "prototypeHref": "#book"
  },
  "oneTime": "One-time",
  "monthly": "Monthly",
  "perMonth": "/ month",
  "checkout": {
    "label": "Checkout →",
    "href": "/checkout",
    "prototypeHref": "#checkout"
  },
  "toastAdded": "Added: ",
  "toastDefault": "Added to cart",
  "toastViewCart": "View cart"
};

export const site = {
  "name": "Xvox Labs",
  "logoText": "xvox labs",
  "logoMark": "X"
};

export const pending = {
  "legalPages": [
    {
      "name": "Terms of Service",
      "status": "pending: no approved legal content"
    },
    {
      "name": "Cookie Policy",
      "status": "pending: no approved legal content"
    },
    {
      "name": "Marketplace Terms",
      "status": "pending: no approved legal content"
    }
  ],
  "legalRule": "Do not publish placeholder legal text or invent legal terms."
};

export const cartDrawer = [
  {
    "tag": "b",
    "text": "Your cart"
  },
  {
    "tag": "button",
    "text": "✕"
  },
  {
    "tag": "div.empty",
    "text": "Your cart is empty. Browse the marketplace"
  },
  {
    "tag": "a.btn",
    "text": "Browse the marketplace",
    "href": "/marketplace",
    "prototypeHref": "#market"
  },
  {
    "tag": "p.note",
    "text": "Want something built for you instead? Book a call"
  },
  {
    "tag": "a",
    "text": "Book a call",
    "href": "/book",
    "prototypeHref": "#book"
  }
];

export const voxChat = [
  {
    "tag": "b",
    "text": "Vox"
  },
  {
    "tag": "span",
    "text": "AI agent · Xvox Labs"
  },
  {
    "tag": "button",
    "text": "↺"
  },
  {
    "tag": "button",
    "text": "✕"
  },
  {
    "tag": "span",
    "text": "Chat"
  },
  {
    "tag": "span",
    "text": "Plan"
  },
  {
    "tag": "span",
    "text": "Details"
  },
  {
    "tag": "span",
    "text": "Time"
  },
  {
    "tag": "label",
    "text": "Message Vox"
  },
  {
    "tag": "button",
    "text": "Send"
  },
  {
    "tag": "textarea[placeholder]",
    "text": "Type your answer…"
  }
];

// Lead form ("Start a project") text the prototype builds in code (bookForm, drawPref and the submit
// handler). Extracted verbatim (Phase 4, step 1); used by the homepage contact block and later /book.
// Confirmation: approved demo-mode wording (Nov 21, 2026). The prototype's "Request received." and
// its email promise are not used, and there is no "Sending…" state: nothing is sent or stored.
export const leadForm = {
  "groups": { "solutions": "Solutions", "services": "Services", "other": "Other" },
  "error": "Add your name, a valid work email and your company.",
  "preference": { "about": "About: {about}", "path": "Path: {path}", "clear": "Clear ✕", "notSure": "Not sure yet" },
  "defaultAbout": "General enquiry",
  "done": { "heading": "Thanks, {name}.", "demoNote": "Demo mode: nothing was stored in this view." }
};

// Cart toggle on item cards: removing an item that is already in the cart (prototype toast).
export const cartToggle = {
  "removed": "Removed from cart",
  "addLabel": "Add {name} to cart"
};

// Official Xvox Studio site (owner, Dec 3, 2026).
export const xvoxStudio = { name: "Xvox Studio", href: "https://xvoxstudio.com/" };

// Button names for the homepage marketplace carousel (read by screen readers).
export const railControls = { previous: "Previous items", next: "Next items", loadMore: "Load more" };
