import { existsSync } from "node:fs";
import { join } from "node:path";

// "How we help you" pictures (server only): owner-approved AI illustrations (Higgsfield) saved as
// public/images/services/help/<service-id>-<row>.png. A row without a file keeps the ServiceArt crop.
export function helpPicture(serviceId, index) {
  const src = `/images/services/help/${serviceId}-${index + 1}.png`;
  return existsSync(join(process.cwd(), "public", src)) ? src : null;
}
