/**
 * Additional city records + city/service cross-content for Palmetto Electrician.
 * Same rules as locations.ts: no invented business facts, service areas only.
 */
import type { City, CityService } from "./types";

export const moreCities: City[] = [
  {
    slug: "ellenton",
    stateSlug: "fl",
    county: "Manatee",
    status: "PUBLISHED",
    zips: ["34222"],
    areas: ["Downtown Ellenton", "US-301 corridor", "Manatee River north bank"],
    intro: [
      "Ellenton sits just east of Palmetto along US-301, a small town with a mix of older homes, manufactured housing, and newer development along the corridor. Electrical calls here lean practical: panel and breaker work in older homes, outlet and switch repairs, and storm-season readiness.",
      "Ellenton is a neighboring service area to Palmetto. There is no Ellenton office — electricians serving Ellenton are independent local electricians who also serve Palmetto and Bradenton.",
    ],
    housingNotes: [
      "Older homes along US-301: aging panels and ungrounded circuits.",
      "Manufactured and mobile homes: smaller panels and unique grounding and feeder considerations.",
      "Newer corridor development: modern panels with EV and lighting demand.",
    ],
    localIssues: [
      {
        title: "Small panels in older and manufactured homes",
        body: "Smaller services and panels fill up fast. A new appliance or charger circuit often means a panel conversation, not just a new breaker.",
      },
      {
        title: "Storm exposure along the river corridor",
        body: "Ellenton shares Palmetto's thunderstorm and surge exposure, and outdoor equipment along the corridor takes the same salt-air and rain wear.",
      },
      {
        title: "GFCI protection in older kitchens and baths",
        body: "Older Ellenton kitchens and bathrooms often predate GFCI requirements. Outlet upgrades in those rooms usually mean GFCI protection, not just a new device.",
      },
    ],
    popularServices: [
      "electrical-panel-upgrades",
      "outlet-switch-repair",
      "troubleshooting-power-loss",
    ],
    nearby: ["palmetto", "bradenton", "parrish", "terra-ceia"],
    faqs: [
      {
        q: "Do electricians work on manufactured homes in Ellenton?",
        a: "Yes, with the caveat that manufactured homes have their own panel, feeder, and grounding setups. The electrician quoting the job should ask about the home type up front so the quote matches the actual setup.",
      },
      {
        q: "Does electrical work in Ellenton need a permit?",
        a: "Work that changes a service, panel, or circuit generally needs a permit and inspection in Manatee County. The electrician should confirm the requirement for your specific job in the quote.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    slug: "parrish",
    stateSlug: "fl",
    county: "Manatee",
    status: "PUBLISHED",
    zips: ["34219"],
    areas: [
      "Downtown Parrish",
      "US-301 corridor",
      "North River Ranch",
      "Harrison Ranch",
    ],
    intro: [
      "Parrish is Manatee County's fast-growing eastern community — new subdivisions, new schools, and new panels, with an older rural core along US-301. The electrical work here skews newer: EV chargers, lighting, outdoor circuits, and generator hookups for homes that were built to modern code but are already filling their panels.",
      "Parrish is served as a neighboring service area to Palmetto. Growth here is rapid, and electricians set their own travel limits, so availability for a specific Parrish address depends on the job.",
    ],
    housingNotes: [
      "New subdivisions (North River Ranch, Harrison Ranch, and others): modern panels, grounded circuits, smart-home wiring.",
      "Older rural homes along US-301: aging panels and wiring from earlier eras.",
      "Large lots and acreage properties: longer runs for outdoor lighting, gates, and outbuildings.",
    ],
    localIssues: [
      {
        title: "New panels filling up fast",
        body: "A modern 200-amp panel in a new Parrish home can still fill quickly once an EV charger, a pool circuit, and a workshop are added. Capacity checks come before new circuits, not after.",
      },
      {
        title: "Long outdoor runs",
        body: "Larger lots mean longer runs to gates, barns, and outbuildings. Voltage drop and burial depth matter more here than on a small city lot.",
      },
      {
        title: "Storm-season readiness in new homes",
        body: "New does not mean storm-proof. Surge protection and generator transfer switches are common Parrish requests precisely because the homes are new and the owners want to protect them.",
      },
    ],
    popularServices: [
      "ev-charger-installation",
      "generator-transfer-switch",
      "outdoor-lighting",
      "whole-home-surge-protection",
    ],
    nearby: ["palmetto", "bradenton", "ellenton", "terra-ceia"],
    faqs: [
      {
        q: "Is Parrish in the service area even though it is growing so fast?",
        a: "Yes — Parrish is a neighboring service area to Palmetto. Because the area is growing quickly, electrician availability can vary by week and by job, but Parrish jobs are regularly taken.",
      },
      {
        q: "My new Parrish home already has a modern panel — why would I need an upgrade?",
        a: "Usually you would not, for the panel itself. The common Parrish jobs are additions — an EV charger circuit, a generator transfer switch, or outdoor circuits — that need capacity checks and new circuits on an otherwise modern panel.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    slug: "terra-ceia",
    stateSlug: "fl",
    county: "Manatee",
    status: "PUBLISHED",
    zips: ["34250"],
    areas: ["Terra Ceia village", "Terra Ceia Bay shoreline", "US-19 corridor"],
    intro: [
      "Terra Ceia is a small bayfront community south of Palmetto, on Terra Ceia Bay — quiet streets, waterfront homes, and a slower pace than the growth corridors to the east. Electrical work here is shaped by the bay: salt air, storm exposure, and older homes with aging panels.",
      "Terra Ceia is a neighboring service area to Palmetto. It is a small market, and electrician availability depends on the job and travel, but Terra Ceia jobs are taken as part of the Palmetto-area service area.",
    ],
    housingNotes: [
      "Bayfront and waterfront homes: salt-air corrosion on outdoor equipment is the dominant wear factor.",
      "Older village homes: aging panels, ungrounded circuits, and fuse boxes in the oldest stock.",
      "Small-lot and rural properties: a mix of older wiring and newer updates.",
    ],
    localIssues: [
      {
        title: "Salt air on bayfront equipment",
        body: "Outdoor disconnects, fixtures, and panel hardware corrode faster on the bay than inland. Weatherproof, corrosion-resistant hardware and periodic inspection matter more here than almost anywhere else in the service area.",
      },
      {
        title: "Storm surge and power outages",
        body: "Bayfront homes face storm surge and extended outages. Generator transfer switches and surge protection are common Terra Ceia requests, sized for the circuits that matter during an outage.",
      },
      {
        title: "Older panels in village homes",
        body: "The oldest Terra Ceia homes carry the same panel and wiring issues as Palmetto's older stock — full panels, outdated brands, and ungrounded circuits.",
      },
    ],
    popularServices: [
      "electrical-panel-upgrades",
      "generator-transfer-switch",
      "outdoor-lighting",
    ],
    nearby: ["palmetto", "bradenton", "ellenton", "parrish"],
    faqs: [
      {
        q: "Do electricians travel to Terra Ceia?",
        a: "Yes, as part of the Palmetto-area service area. Terra Ceia is small, so scheduling depends on the job and the electrician's route, but it is served.",
      },
      {
        q: "What electrical work matters most for a bayfront home?",
        a: "Corrosion-resistant outdoor equipment, GFCI protection in wet locations, surge protection for storm season, and a generator plan for outages. An electrician can prioritize those for the specific house.",
      },
    ],
    updated: "2026-10-31",
  },
];

export const cityServices: CityService[] = [
  {
    citySlug: "palmetto",
    serviceSlug: "electrical-panel-upgrades",
    status: "PUBLISHED",
    localAngle: [
      "Palmetto's older homes are the reason panel upgrades come up so often here: fuse boxes, full panels, and panels from brands electricians no longer trust are all common in the town's mid-century stock.",
      "Riverfront homes add a second factor — salt air reaches outdoor service equipment, so the panel, meter hardware, and disconnect should be inspected together, not just the panel interior.",
      "The practical consequence is that a Palmetto panel job should start with an inspection, not a price. The electrician checks the panel brand, the service size, the meter hardware, and the grounding, then quotes the panel and any service work together. That inspection also catches the riverfront factor — corroded outdoor hardware that a panel-only quote would miss."],
    localFaqs: [
      {
        q: "How common are fuse boxes in Palmetto?",
        a: "Common enough that electricians ask about them on the first call. A fuse box is not an automatic emergency, but it limits what the home can add — an EV charger, a new AC, or a kitchen circuit usually means a panel upgrade first.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    citySlug: "palmetto",
    serviceSlug: "troubleshooting-power-loss",
    status: "PUBLISHED",
    localAngle: [
      "Partial outages in Palmetto often trace to storm-related faults: a loose connection shaken by wind, a GFCI tripped by driving rain, or a surge-damaged device after a thunderstorm.",
      "If neighbors are out too, the problem is likely the utility feed. If only your home is affected, an electrician traces from the panel outward — the pattern of what is out and what works is the diagnosis.",
      "The pattern of the outage is what an electrician asks about first: which rooms are out, whether lights flicker or just die, and whether neighbors are affected. That pattern separates a utility problem from a panel problem from a single-circuit fault, and it determines whether the visit is urgent or routine. Keeping a note of what was running when the power failed helps the diagnosis considerably."],
    localFaqs: [
      {
        q: "My power went out during a storm but my neighbors have power. Who do I call?",
        a: "An electrician. If neighbors have power and your home does not — and no breaker or GFCI explains it — the fault is on your side of the meter, and an electrician traces it from the panel outward.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    citySlug: "bradenton",
    serviceSlug: "electrical-panel-upgrades",
    status: "PUBLISHED",
    localAngle: [
      "Bradenton's west-side mid-century homes carry the same panel issues as Palmetto's older stock, while Lakewood Ranch homes more often need capacity checks for additions than full panel replacements.",
      "Condo and HOA properties downtown may need building coordination for panel work that touches common areas or requires a building-wide shutoff.",
      "The practical consequence is that a Bradenton panel job should start with an inspection of the panel brand, the service size, and the building situation. For a single-family home the scope is usually straightforward; for a condo or HOA property the electrician should confirm shutoff coordination and any building rules before quoting, so the job is not delayed on the day."],
    localFaqs: [
      {
        q: "I live in a Bradenton condo. Can my panel be upgraded?",
        a: "Work inside your unit is usually straightforward, but panel work that affects common areas or needs a building shutoff requires coordination with the building or HOA. The electrician should ask about that before quoting.",
      },
    ],
    updated: "2026-10-31",
  },
  {
    citySlug: "parrish",
    serviceSlug: "ev-charger-installation",
    status: "PUBLISHED",
    localAngle: [
      "Parrish's new subdivisions are where EV charger questions concentrate: modern panels, longer garage runs, and homeowners adding a charger to a home that already has a pool circuit, a workshop, and smart-home loads.",
      "The load calculation matters more here than the charger brand — a new panel can still be heavily loaded, and the honest answer is sometimes a lower charger setting or load management rather than a panel upgrade.",
      "The practical consequence is that a Parrish charger job should start with the load calculation, not the charger box. The electrician totals the home's major loads, checks the panel's free capacity, and quotes the circuit — and any load-management device or panel work — as one scope. That calculation is what separates a charger that charges at full rate from one that trips the main breaker on a summer afternoon."],
    localFaqs: [
      {
        q: "My Parrish home is only a few years old. Do I still need a load calculation for an EV charger?",
        a: "Yes. Age does not equal spare capacity. A new home with a pool, a workshop, and electric appliances can already be close to its service limit, and the calculation is what shows whether a charger circuit fits cleanly.",
      },
    ],
    updated: "2026-10-31",
  },
];
