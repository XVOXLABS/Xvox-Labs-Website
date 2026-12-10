// Marketplace card pictures (owner, Dec 10, 2026): AI illustrations (Higgsfield gpt_image_2_6, flat line art in the
// site colours, no text), one per product, in public/images/marketplace/<id>.png. A product without one shows its type glyph.
const ids = new Set([
  "bp-lead-management", "bp-knowledge", "bp-blog-content", "bp-business-ops", "bp-travel-planning", "bp-voice-engagement",
  "sk-lead-qualifier", "sk-enquiry-summarizer", "sk-closing-strategy", "sk-topic-researcher", "sk-seo-blog-writer",
  "sk-content-auditor", "sk-social-content", "sk-brand-visual", "sk-weekly-content-review",
  "au-lead-router", "au-blog-drafting", "au-blog-automation", "au-sales-automation",
  "tl-lead-inbox", "tl-sales-dashboard",
]);

export const itemImage = (id) => (ids.has(id) ? `/images/marketplace/${id}.png` : null);
