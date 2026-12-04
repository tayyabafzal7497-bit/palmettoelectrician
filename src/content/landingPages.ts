import type { LandingPage } from "./types";

/**
 * PPC landing pages. Call-brand compliant: copy describes what the electrician
 * does and what to expect, and never claims Palmetto Electrician's own crews,
 * trucks, offices, licenses, or reviews.
 */
export const landingPages: LandingPage[] = [
  {
    slug: "panel-upgrade",
    serviceSlug: "electrical-panel-upgrades",
    headline: "Palmetto Panel Upgrades — Clear Quotes, Safe Panels",
    subhead:
      "Tell us about your panel and we'll connect you with an independent local electrician. You get a written quote, a load check, and an explanation of the work before anything starts.",
    bullets: [
      "Written, line-item quote before the job starts",
      "Load calculation and panel size explained in plain terms",
      "Permit and inspection handled by the electrician",
      "Every circuit relabeled and tested before sign-off",
      "Walkthrough of the new panel when the work is done",
    ],
    faqs: [
      {
        q: "How much does a panel upgrade cost in Palmetto?",
        a: "It depends on panel size, the condition of the meter and service entrance, whether the service itself must be upgraded, and permit fees. An electrician will give you a written quote after inspecting the panel — that quote should spell out the panel size, breaker types, and permit handling.",
      },
      {
        q: "Will my power be off all day?",
        a: "Power is off during the swap itself, usually a few hours, and the electrician should tell you the expected window before work starts. Plan around it: charge phones and keep the fridge closed.",
      },
      {
        q: "Do I need a permit for a panel upgrade?",
        a: "Panel work that changes the service generally needs a permit and inspection in Manatee County. The electrician doing the job should handle the permit and explain the inspection step in the quote.",
      },
    ],
    kwWhitelist: [
      "panel upgrade palmetto fl",
      "electrical panel replacement palmetto",
      "breaker panel upgrade palmetto",
      "fuse box replacement palmetto fl",
      "electrician palmetto fl panel",
    ],
  },
  {
    slug: "ev-charger",
    serviceSlug: "ev-charger-installation",
    headline: "Palmetto EV Charger Installation — Sized Right, First Time",
    subhead:
      "A dedicated charger circuit starts with a load calculation, not a guess. We'll connect you with an independent local electrician who checks your panel's capacity before quoting.",
    bullets: [
      "Load calculation before you buy the charger",
      "Dedicated circuit sized for your charger model",
      "Panel work quoted together with the circuit — no surprises",
      "Permit and inspection handled by the electrician",
      "Charging tested with your vehicle before sign-off",
    ],
    faqs: [
      {
        q: "Do I need a panel upgrade for an EV charger?",
        a: "Not always. It depends on the load calculation: what the house draws at peak, the charger amperage, and the service size. Some homes fit a charger circuit easily; others need load management or an upgrade.",
      },
      {
        q: "How long does an EV charger install take?",
        a: "Most installs take a few hours once the circuit route is planned. Longer runs from the panel, panel work, or inspection scheduling can extend it — your electrician should give you a timeline with the quote.",
      },
    ],
    kwWhitelist: [
      "ev charger installation palmetto fl",
      "tesla charger install palmetto",
      "home ev charger electrician palmetto",
      "level 2 charger installation palmetto fl",
    ],
  },
  {
    slug: "emergency-electrician",
    serviceSlug: "troubleshooting-power-loss",
    headline: "Palmetto Electrician — Power Out? Get Help Fast",
    subhead:
      "Partial outages, flickering lights, and dead circuits traced to the cause. Tell us what is out and what you have already checked, and we'll connect you with an independent local electrician.",
    bullets: [
      "Tell us the pattern — what is out, what flickers, what works",
      "Breaker and GFCI checks explained before the visit",
      "Fault traced from the panel outward, not guessed at",
      "Burning smell or buzzing at the panel treated as urgent",
      "Written scope before any repair work starts",
    ],
    faqs: [
      {
        q: "Should I call the power company or an electrician first?",
        a: "If neighbors are out, or the whole house is out with no tripped breaker, call the utility first. If only part of the house is affected, or breakers and GFCIs are fine, call an electrician.",
      },
      {
        q: "Is flickering lights an emergency?",
        a: "Flickering across several rooms, especially with a burning smell, buzzing at the panel, or heat, should be treated as urgent. A single flickering bulb is usually just the bulb.",
      },
    ],
    kwWhitelist: [
      "emergency electrician palmetto fl",
      "power outage electrician palmetto",
      "electrician near me palmetto fl",
      "flickering lights electrician palmetto",
    ],
  },
];
