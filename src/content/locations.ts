/**
 * Location content for Palmetto Electrician (Palmetto & Manatee County).
 * City + CityService model mirrors src/content/types.ts.
 * Business rule: Palmetto Electrician is a call brand for LeadSmart buyers.
 * Copy never claims Palmetto Electrician's own electricians, crews, offices
 * or reviews. Towns are service areas, never offices.
 * Scope honesty: this is a focused Palmetto-area site. The service area is
 * Palmetto and nearby Manatee County towns — not a statewide network.
 */
import type { StateInfo, City } from "./types";

export const stateInfos: StateInfo[] = [
  {
    slug: "fl",
    name: "Florida",
    abbr: "FL",
    intro: [
      "Manatee County's housing runs from Palmetto's older riverside homes and mid-century block houses to the fast-growing subdivisions around Parrish and Lakewood Ranch. Concrete block construction is the regional standard, and many older homes still carry the wiring they were built with — two-wire circuits, fuse boxes, and panels that predate modern loads.",
      "Electrical work here is shaped by the Gulf Coast climate more than by age alone: salt air corrodes connections and outdoor equipment, summer thunderstorms bring surges and outages, and hurricane season makes generator and surge questions a regular part of the conversation.",
    ],
    details: {
      housing:
        "The Manatee County housing stock mixes older Palmetto and Bradenton homes — block construction, many built from the 1950s through the 1980s, with wiring from their original eras — and newer subdivisions in Parrish and east Bradenton built from the 2000s onward with modern panels and grounded circuits. Waterfront and riverfront homes add their own exposure: salt air, humidity, and storm-driven water all reach outdoor electrical equipment faster than inland.",
      climate:
        "Salt air corrodes outdoor fixtures, disconnects, and panel hardware along the coast and riverfront. Summer thunderstorms bring frequent lightning and the surges that follow it, and tropical storm season regularly knocks out power for hours or days. Humidity works into outdoor boxes and GFCI devices, which is why outdoor and garage circuits fail more often here than in drier markets.",
      permits:
        "Electrical work that changes a service, panel, or circuit generally requires a permit and inspection in Manatee County; simple device replacements, like swapping a like-for-like outlet or switch, generally do not. The electrician doing the job should confirm the permit requirement for the specific work in the quote — permit rules vary by the scope of the job, not by the town.",
    },
    updated: "2026-10-31",
  },
];

export interface Region {
  name: string;
  blurb: string;
  citySlugs: string[];
}

export const regions: Region[] = [
  {
    name: "Palmetto & the Manatee River",
    blurb:
      "The home market: Palmetto itself, plus Ellenton across the river's north bank and the Terra Ceia bayfront — older homes, riverfront exposure, and small-town stock.",
    citySlugs: ["palmetto", "ellenton", "terra-ceia"],
  },
  {
    name: "Bradenton Area",
    blurb:
      "Bradenton and fast-growing Parrish to the east — a mix of mid-century homes, newer subdivisions, and the US-301 growth corridor.",
    citySlugs: ["bradenton", "parrish"],
  },
];

export const cities: City[] = [
  {
    slug: "palmetto",
    stateSlug: "fl",
    county: "Manatee",
    status: "PUBLISHED",
    zips: ["34220", "34221"],
    areas: [
      "Downtown Palmetto",
      "Manatee River waterfront",
      "US-41 corridor",
      "East Palmetto",
      "Riviera Dunes",
    ],
    intro: [
      "Palmetto sits on the north bank of the Manatee River, across from Bradenton, and its housing shows every era of the town's growth: historic homes near downtown, mid-century block houses, and newer subdivisions on the east side. That mix is exactly why electrical calls here vary so much — a fuse box in one house, a full panel in the next, and a new-build EV charger question down the street.",
      "Palmetto is the center of this site's service area, and the market here is small by design. LeadSmart's Palmetto data covers only a handful of ZIPs, so this site focuses on doing the local work well — panels, breakers, troubleshooting, and storm-season readiness — rather than claiming coverage it does not have.",
    ],
    housingNotes: [
      "Historic and mid-century homes near downtown: older wiring, fuse boxes, and two-prong outlets are common.",
      "Mid-century block houses across town: aluminum branch wiring from the 1960s and 70s shows up regularly.",
      "Newer subdivisions on the east side: modern panels, grounded circuits, and EV charger and generator questions.",
      "Riverfront homes: salt air and storm exposure reach outdoor panels, disconnects, and fixtures first.",
    ],
    localIssues: [
      {
        title: "Older panels and fuse boxes",
        body: "Palmetto's older stock still runs on panels and fuse boxes that predate modern loads. A panel that was fine for a 1960s household struggles with central air, an electric range, and a home office — and a fuse box cannot be expanded the way a breaker panel can.",
      },
      {
        title: "Salt air on outdoor equipment",
        body: "Riverfront and coastal air corrodes outdoor disconnects, meter hardware, and light fixtures faster than inland. Outdoor equipment here needs weatherproof, corrosion-resistant hardware and regular inspection, not just a like-for-like swap.",
      },
      {
        title: "Storm-season outages and surges",
        body: "Summer thunderstorms and tropical systems bring both outages and surges to Palmetto. That is why surge protection and transfer-switch questions come up every storm season — and why the time to answer them is before a storm, not during one.",
      },
    ],
    popularServices: [
      "electrical-panel-upgrades",
      "circuit-breaker-repair",
      "troubleshooting-power-loss",
      "generator-transfer-switch",
    ],
    nearby: ["bradenton", "ellenton", "terra-ceia", "parrish"],
    faqs: [
      {
        q: "Do electricians serve all of Palmetto, or just parts of town?",
        a: "Palmetto Electrician connects homeowners across Palmetto — downtown, the riverfront, the US-41 corridor, and the east side — with independent local electricians. Electricians set their own travel limits, so your match depends on the job and the location, but Palmetto itself is the core service area.",
      },
      {
        q: "Does electrical work in Palmetto need a permit?",
        a: "Work that changes a service, panel, or circuit generally needs a permit and inspection in Manatee County. Simple like-for-like device replacements generally do not. The electrician quoting your job should confirm the permit requirement for your specific scope.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    slug: "bradenton",
    stateSlug: "fl",
    county: "Manatee",
    status: "PUBLISHED",
    zips: ["34205", "34208", "34209"],
    areas: [
      "Downtown Bradenton",
      "Riverwalk area",
      "West Bradenton",
      "Palma Sola",
      "Lakewood Ranch",
    ],
    intro: [
      "Bradenton, just across the Manatee River from Palmetto, is the larger neighbor in this service area — downtown and the Riverwalk, mid-century neighborhoods to the west, and the fast-growing Lakewood Ranch area to the east. The electrical work follows the same split: older homes with aging panels and wiring, and newer homes asking for EV chargers, lighting, and generator hookups.",
      "Bradenton is served as a neighboring service area to Palmetto, not as a separate office or branch. Electricians who take Bradenton jobs are the same independent local electricians serving Palmetto, and they set their own travel limits.",
    ],
    housingNotes: [
      "Mid-century homes west of downtown: older panels, ungrounded circuits, and aluminum wiring in 1960s–70s stock.",
      "Downtown and Riverwalk-area condos and homes: compact panels, shared walls, and HOA rules on exterior work.",
      "Lakewood Ranch and east-side subdivisions: modern construction, smart-home and EV charger demand.",
      "Waterfront homes along Palma Sola and the river: salt-air exposure on outdoor equipment.",
    ],
    localIssues: [
      {
        title: "Aging panels in mid-century homes",
        body: "Bradenton's west-side stock carries many of the same panel problems as Palmetto's older homes: full panels, outdated brands, and fuse boxes that cannot support modern loads.",
      },
      {
        title: "Storm surges on the riverfront",
        body: "Homes near the river and bay see the same lightning and surge exposure as Palmetto, and pool and outdoor equipment circuits are frequent surge victims.",
      },
      {
        title: "New-subdivision capacity questions",
        body: "In Lakewood Ranch and other newer areas, the questions are different: EV charger circuits, generator hookups, and lighting upgrades on panels that are modern but already heavily loaded.",
      },
    ],
    popularServices: [
      "electrical-panel-upgrades",
      "ev-charger-installation",
      "outdoor-lighting",
      "whole-home-surge-protection",
    ],
    nearby: ["palmetto", "ellenton", "parrish", "terra-ceia"],
    faqs: [
      {
        q: "Is Bradenton in Palmetto Electrician's service area?",
        a: "Yes. Bradenton is a neighboring service area to Palmetto, served by the same independent local electricians. Your match depends on the job and the electrician's travel limits, but Bradenton jobs are regularly taken.",
      },
      {
        q: "Do you handle condo and HOA electrical work in Bradenton?",
        a: "Electricians can handle work inside a condo unit, but HOA and building rules may govern exterior work, panel changes in common areas, and shutoff coordination. The electrician quoting the job should ask about HOA rules before starting.",
      },
    ],
    updated: "2026-10-31",
  },
];

export function cityLabel(c: Pick<City, "slug" | "stateSlug">): string {
  const state = stateInfos.find((s) => s.slug === c.stateSlug);
  const name = c.slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return `${name}, ${state ? state.abbr : "FL"}`;
}
