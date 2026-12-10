import { leadResponse } from "./leadResponse";

// Signature scenes per homepage flow (owner's brief, Dec 10, 2026). Flows without one use the shared beats only.
export const scenes = {
  "leads-go-cold": leadResponse,
};

// Trigger typing waits for the scene's opening (the Lead response form docks first).
export const triggerDelay = { "leads-go-cold": 650 };
