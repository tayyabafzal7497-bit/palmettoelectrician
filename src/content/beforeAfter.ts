import type { BeforeAfter } from "./types";

/**
 * Before/after photo pairs.
 *
 * Stock/generated pairs must be labeled as EXAMPLES, never "our jobs" or
 * "our work" — see the `isExample` flag. Add real project photos only
 * with the homeowner's written consent.
 */
export const beforeAfters: BeforeAfter[] = [
  {
    slug: "panel-upgrade-before-after",
    title: "200A Panel Upgrade & Circuit Labeling",
    serviceSlug: "electrical-panel-upgrades",
    beforePhoto: "/photos/breaker-repair.webp",
    afterPhoto: "/photos/panel-upgrade.webp",
    caption:
      "Diagnosing crowded, aging breakers and upgrading to a cleanly labeled 200A main panel.",
    isExample: true,
  },
  {
    slug: "gfci-outlet-upgrade-before-after",
    title: "Kitchen Circuit Testing to GFCI Protection",
    serviceSlug: "outlet-switch-repair",
    beforePhoto: "/photos/troubleshooting.webp",
    afterPhoto: "/photos/outlet-repair.webp",
    caption:
      "Testing faulted kitchen circuits and installing a clean, code-compliant GFCI outlet.",
    isExample: true,
  },
  {
    slug: "ev-charger-surge-before-after",
    title: "Panel Surge Prep to Dedicated Level 2 EV Charger",
    serviceSlug: "ev-charger-installation",
    beforePhoto: "/photos/surge-protection.webp",
    afterPhoto: "/photos/ev-charger.webp",
    caption:
      "Pairing whole-home surge protection with a dedicated, neatly piped garage EV charger.",
    isExample: true,
  },
  {
    slug: "outdoor-lighting-before-after",
    title: "Exterior Utility Setup to Architectural Lighting",
    serviceSlug: "outdoor-landscape-lighting",
    beforePhoto: "/photos/generator.webp",
    afterPhoto: "/photos/outdoor-lighting.webp",
    caption:
      "Weatherproof exterior conduit work and warm dusk architectural & pathway lighting.",
    isExample: true,
  },
];
