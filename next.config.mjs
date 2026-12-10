import { serviceDetailIds } from "./data/serviceDetailIds.js";

// Only services that had a standalone page need a legacy redirect. Services with their own page again
// (SERVICE-PAGES-1) are served there instead.
const legacyServices = {
  design: ["ux-research", "ux-audit", "product-design", "ui-design", "web", "design-system", "nano-tools", "white-label"],
  ai: ["custom-agents", "ai-setup", "orchestration", "training"],
  brand: ["seo-aeo", "brand-identity", "brand-assets", "launch-kit", "social-creatives", "content-systems"],
  safe: ["safe-review", "ai-policy", "release-reviews"],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stop `next dev` from writing its own block into AGENTS.md.
  agentRules: false,
  devIndicators: false,
  async redirects() {
    return Object.entries(legacyServices).flatMap(([area, ids]) =>
      ids.filter((id) => !serviceDetailIds.includes(id)).map((id) => ({
        source: `/services/${area}/${id}`,
        destination: `/services/${area}#${id}`,
        permanent: true,
      })),
    );
  },
};

export default nextConfig;
