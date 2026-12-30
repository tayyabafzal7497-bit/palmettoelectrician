import type { Problem } from "./types";

/**
 * Homepage symptom finder: plain-words symptom -> likely cause ->
 * the service that fixes it and the guide that explains it.
 * guideSlug values reference articles.ts / articlesMore.ts.
 */
export const problems: Problem[] = [
  {
    slug: "breaker-trips",
    symptom: "A breaker keeps tripping",
    cause: "An overloaded circuit, a failing breaker, or a fault on the circuit.",
    serviceSlug: "circuit-breaker-repair",
    guideSlug: "breaker-keeps-tripping",
    urgency: "medium",
  },
  {
    slug: "half-house-out",
    symptom: "Half the house lost power",
    cause: "A tripped main or branch breaker, a failed connection, or a service problem.",
    serviceSlug: "troubleshooting-power-loss",
    guideSlug: "breaker-keeps-tripping",
    urgency: "high",
  },
  {
    slug: "flickering-lights",
    symptom: "Lights flicker across several rooms",
    cause: "A loose neutral or service connection, or a circuit problem — urgent if paired with a smell or heat.",
    serviceSlug: "troubleshooting-power-loss",
    guideSlug: "breaker-keeps-tripping",
    urgency: "high",
  },
  {
    slug: "dead-outlet",
    symptom: "An outlet is dead but the breaker is fine",
    cause: "A tripped GFCI upstream, a loose connection, or a failed device on the same run.",
    serviceSlug: "outlet-switch-repair",
    guideSlug: "gfci-outlets-explained",
    urgency: "medium",
  },
  {
    slug: "gfci-wont-reset",
    symptom: "A GFCI outlet will not reset",
    cause: "A fault on the circuit, moisture in an outdoor box, or a failed GFCI device.",
    serviceSlug: "outlet-switch-repair",
    guideSlug: "gfci-outlets-explained",
    urgency: "medium",
  },
  {
    slug: "burning-smell-panel",
    symptom: "Burning smell or buzzing at the breaker panel",
    cause: "A loose or overheating connection inside the panel — stop and call promptly.",
    serviceSlug: "emergency-electrician",
    guideSlug: "burning-smell-from-breaker-panel",
    urgency: "high",
  },
  {
    slug: "no-room-panel",
    symptom: "The panel is full and you need a new circuit",
    cause: "Every breaker slot is taken, or tandem breakers have filled the last gaps.",
    serviceSlug: "electrical-panel-upgrades",
    guideSlug: "panel-upgrade-signs",
    urgency: "low",
  },
  {
    slug: "ev-charger-panel",
    symptom: "You bought an EV and need a home charger",
    cause: "A dedicated circuit is needed, and the panel must have capacity for a continuous load.",
    serviceSlug: "ev-charger-installation",
    guideSlug: "ev-charger-home-guide",
    urgency: "low",
  },
];
