/**
 * Palmetto Electrician — extended service content.
 * Same rules as services.ts: call-brand copy, no invented prices, no
 * "our electricians" claims. Do NOT import this from services.ts or vice versa;
 * the page layer concatenates the two arrays.
 */
import type { Service } from "./types";

const TIMELINE = ["As soon as possible", "Within a month", "Just planning ahead"];
const UPDATED = "2026-10-31";

const DIY_STOP = [
  "Opening a breaker panel or working on live circuits",
  "Replacing a breaker with a different type or size",
  "Running new circuits or extending wiring",
  "Any work where you smell burning, see scorching, or feel heat",
];

export const moreServices: Service[] = [
  {
    slug: "ev-charger-installation",
    name: "EV Charger Installation",
    category: "installation",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/ev-charger.webp",
    seoTitle: "EV Charger Installation in Palmetto, FL",
    metaDescription:
      "EV charger installation in Palmetto, FL. A dedicated circuit sized for your charger and your panel, installed by a local electrician.",
    h1: "EV Charger Installation in Palmetto, FL",
    answer:
      "A home EV charger needs a dedicated circuit sized for the charger, and a panel with room for it. An electrician first does a load calculation — what the house already draws at peak — then quotes the charger circuit, the breaker, and any panel work together, so you are not surprised by a panel upgrade after the charger is bought.",
    intro: [
      "Most EV owners start with a regular outlet and quickly want a dedicated charger: faster charging, a cleaner install, and no extension cords through the garage. The charger itself is the easy part. The real question is capacity — whether the panel and service can carry a continuous 40- or 50-amp load on top of air conditioning, water heating, and everything else.",
      "That is why the load calculation comes first. In a newer Palmetto subdivision with a 200-amp service, a charger circuit is often straightforward. In an older home with a 100-amp service and a full panel, the honest answer may be a panel upgrade, a load-management device, or a lower-power charger setting — and the electrician should explain the trade-offs before quoting.",
    ],
    signs: [
      {
        title: "You just bought an EV and charge on a regular outlet",
        body: "Level 1 charging works, but it is slow. A dedicated Level 2 circuit is the usual upgrade, and it needs its own breaker and wiring.",
      },
      {
        title: "Your panel is already full",
        body: "A full panel does not automatically mean a panel upgrade — load management can help — but it does mean the charger circuit needs a proper capacity check first.",
      },
      {
        title: "The charger location is far from the panel",
        body: "Long runs through a garage or around a house affect wire size and cost. The route is part of the quote, not an afterthought.",
      },
    ],
    process: [
      {
        title: "Load calculation and charger choice",
        body: "The electrician calculates the home's peak load, confirms the charger model and its amperage, and quotes the circuit and any panel work.",
      },
      {
        title: "Dedicated circuit and permit",
        body: "A dedicated circuit is run to the charger location, with a permit and inspection where required.",
      },
      {
        title: "Install and charge test",
        body: "The charger is mounted and wired, then tested with the vehicle charging at its set rate before the job is signed off.",
      },
    ],
    costFactors: [
      "Distance from the panel to the charger location",
      "Whether the panel has capacity or needs an upgrade or load management",
      "Charger amperage and whether it is hardwired or plug-in",
      "Permit and inspection requirements",
    ],
    diy: {
      safe: [
        "Choosing the charger model and its location",
        "Checking the panel size and noting how many slots are free",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Do I need a panel upgrade to install an EV charger?",
        a: "Not always. It depends on the load calculation: what the house draws at peak, the charger amperage, and the service size. Some homes fit a charger circuit easily; others need an upgrade or a load-management device. An electrician should show you the calculation, not just the conclusion.",
      },
      {
        q: "Can an EV charger share a circuit with the dryer or range?",
        a: "Sharing is possible with a listed load-management device that prevents both from running at full power at once, but a charger should not simply be wired onto an existing appliance circuit. The device, the wiring, and the breaker must all be rated for the arrangement.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "circuit-breaker-repair",
      "whole-home-surge-protection",
    ],
  },
  {
    slug: "whole-home-surge-protection",
    name: "Whole-Home Surge Protection",
    category: "home-systems",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/surge-protection.webp",
    seoTitle: "Whole-Home Surge Protection in Palmetto, FL",
    metaDescription:
      "Whole-home surge protection in Palmetto, FL. A panel-mounted device that guards appliances and electronics from surges, installed by a local electrician.",
    h1: "Whole-Home Surge Protection in Palmetto, FL",
    answer:
      "A whole-home surge protector is a device mounted at the panel that diverts voltage spikes away from the home's circuits. It protects appliances and electronics from surges caused by lightning nearby, utility switching, and large equipment cycling — but it does not replace point-of-use protectors for sensitive electronics, and it cannot stop a direct lightning strike.",
    intro: [
      "Florida leads the country in lightning, and Palmetto's summer thunderstorms are a regular surge source. A nearby strike does not have to hit the house to push a spike through the service lines, and that spike can damage an AC board, a refrigerator control, or a home office full of electronics in one instant.",
      "A panel-mounted surge device is the first layer: it clamps the spike at the panel before it spreads through the branch circuits. Sensitive equipment still benefits from its own plug-in protector as a second layer. The electrician sizes the device to the panel and service, and checks that the grounding system it relies on is sound.",
    ],
    signs: [
      {
        title: "You have lost electronics after storms",
        body: "If a storm has already claimed a TV, a router, or an AC control board, the house has no surge layer at the panel. That is the gap a whole-home device closes.",
      },
      {
        title: "The home has expensive built-in equipment",
        body: "HVAC controls, pool equipment, well pumps, and smart-home hubs are all surge-sensitive and expensive to replace. They benefit most from panel-level protection.",
      },
      {
        title: "You rely on plug-in strips alone",
        body: "Plug-in strips protect what is plugged into them, and only up to their rating. A panel device protects everything on the circuits, including hardwired equipment.",
      },
    ],
    process: [
      {
        title: "Check the panel and grounding",
        body: "The electrician confirms the panel type, available space, and grounding, since a surge device is only as good as the ground it diverts to.",
      },
      {
        title: "Mount and wire the device",
        body: "The device is mounted at the panel on a dedicated breaker, with short, direct wiring — long leads reduce its effectiveness.",
      },
      {
        title: "Verify the indicator",
        body: "The device's status indicator is checked and explained, including what to do when it shows the device has absorbed a surge and needs replacement.",
      },
    ],
    costFactors: [
      "Device rating and whether one or two layers are installed",
      "Panel space and breaker availability",
      "Condition of the grounding system",
      "Whether sensitive equipment also needs point-of-use protection",
    ],
    diy: {
      safe: [
        "Using plug-in surge protectors for sensitive electronics as a second layer",
        "Noting which equipment has been damaged by past storms",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Does whole-home surge protection stop lightning damage completely?",
        a: "No. It greatly reduces surge damage from nearby strikes and utility events, but a direct strike to the house can exceed any device's rating. Think of it as strong insurance for the common surges, not a guarantee against a direct hit.",
      },
      {
        q: "How long does a surge protector last?",
        a: "It lasts until it has absorbed enough surges to wear out, which is why most devices have a status light. When the light shows the device is spent, it needs replacement — the electrician should explain what the indicator on your specific device means.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "ev-charger-installation",
      "wiring-rewiring",
    ],
  },
  {
    slug: "smoke-carbon-monoxide-detectors",
    name: "Smoke & Carbon Monoxide Detectors",
    category: "home-systems",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/detectors.webp",
    seoTitle: "Smoke & Carbon Monoxide Detector Installation in Palmetto, FL",
    metaDescription:
      "Smoke and carbon monoxide detector installation in Palmetto, FL. Hardwired, interconnected detectors placed where code requires them.",
    h1: "Smoke & Carbon Monoxide Detector Installation in Palmetto, FL",
    answer:
      "Hardwired, interconnected detectors — so when one sounds, they all sound — belong in every bedroom, outside each sleeping area, and on every level, with carbon monoxide detectors near sleeping areas and fuel-burning appliances. An electrician places them to code, wires them to a dedicated circuit where required, and tests the interconnect, because a detector in the wrong spot or with a dead battery is decoration, not protection.",
    intro: [
      "Battery detectors save lives, but they depend on someone changing the battery. Hardwired detectors with battery backup remove that failure mode, and interconnection means a fire in a far room wakes the whole house, not just the room it started in.",
      "Placement rules are specific and easy to get wrong: detectors too close to a kitchen nuisance-trip, detectors in a garage go stale from fumes, and a detector at the top of a stairwell covers a different area than one inside the bedroom. An electrician lays out the locations to code for the specific floor plan, rather than swapping devices one-for-one.",
    ],
    signs: [
      {
        title: "Detectors are over ten years old",
        body: "Detector sensors age out. A detector past ten years should be replaced even if it still beeps on the test button — the sensor, not the button, is what expires.",
      },
      {
        title: "Only one detector sounds during a test",
        body: "If detectors are not interconnected, a fire on one side of the house may not wake someone on the other side. Interconnection is the fix.",
      },
      {
        title: "You have fuel-burning appliances but no CO detector",
        body: "Gas water heaters, furnaces, fireplaces, and attached garages all call for carbon monoxide detection near sleeping areas. CO is odorless, so the detector is the only warning.",
      },
    ],
    process: [
      {
        title: "Layout to code",
        body: "Detector locations are planned for bedrooms, hallways, levels, and CO sources, accounting for kitchens and bathrooms that cause nuisance alarms.",
      },
      {
        title: "Wire and interconnect",
        body: "Detectors are wired to a circuit and interconnected so all units sound together, with battery backup in each unit.",
      },
      {
        title: "Test the whole system",
        body: "Each detector is tested, and the interconnect is verified — triggering one unit should sound them all.",
      },
    ],
    costFactors: [
      "Number of detectors and whether wiring already exists",
      "Whether the home needs new circuits or can use existing ones",
      "Combination smoke/CO units versus separate devices",
      "Access to attics and ceiling cavities for wiring runs",
    ],
    diy: {
      safe: [
        "Testing detectors monthly with the test button",
        "Replacing batteries in battery units on schedule",
        "Noting detector ages and locations for the electrician",
      ],
      stop: [
        "Disabling a detector that nuisance-trips instead of fixing the placement",
        "Painting over a detector or covering its vents",
        "Wiring interconnected detectors without verifying the interconnect",
      ],
    },
    faqs: [
      {
        q: "How often should smoke detectors be replaced?",
        a: "Every ten years from the manufacture date printed on the unit, regardless of whether it still beeps on test. The sensing chamber ages, and a ten-year-old detector may not detect smoke reliably.",
      },
      {
        q: "Do I need a carbon monoxide detector if my home is all electric?",
        a: "If there are no fuel-burning appliances and no attached garage, CO risk is much lower, but many homeowners still add one near sleeping areas for extra safety. An electrician can advise for the specific home — the requirement turns on the fuel sources present.",
      },
    ],
    related: [
      "wiring-rewiring",
      "whole-home-surge-protection",
      "troubleshooting-power-loss",
    ],
  },
  {
    slug: "wiring-rewiring",
    name: "Wiring & Rewiring",
    category: "home-systems",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/breaker-repair.webp",
    seoTitle: "Home Wiring & Rewiring in Palmetto, FL",
    metaDescription:
      "Home wiring and rewiring in Palmetto, FL. Knob-and-tube, aluminum wiring, and ungrounded circuits brought up to modern standards by a local electrician.",
    h1: "Home Wiring & Rewiring in Palmetto, FL",
    answer:
      "Rewiring replaces aging, unsafe, or insufficient wiring — knob-and-tube, aluminum branch wiring, ungrounded two-wire circuits, or cloth-insulated wire — with modern grounded cable on properly protected circuits. It is a phased job, room by room, and an electrician should scope it that way: what must be replaced for safety, what can wait, and what the permit and inspection sequence looks like.",
    intro: [
      "Palmetto's older homes were wired for a different era: fewer circuits, no grounding, and loads a fraction of today's. Aluminum branch wiring from the 1960s and 70s is a particular concern — it expands and contracts more than copper, so connections loosen over time and overheat.",
      "A full rewire is disruptive, which is why scoping matters. Not every old home needs every wire replaced at once. Safety-critical circuits — kitchens, bathrooms, and anything showing heat damage — come first, and the electrician should be explicit about what is urgent, what is recommended, and what can be scheduled later.",
    ],
    signs: [
      {
        title: "Two-prong outlets throughout the house",
        body: "Two-prong outlets usually mean ungrounded wiring. That limits what can be safely plugged in and what protection is available on those circuits.",
      },
      {
        title: "Aluminum wiring from the 1960s or 70s",
        body: "Aluminum branch circuits need proper terminations or replacement. Warm outlets, flickering lights, or a history of connection problems are warning signs.",
      },
      {
        title: "Cloth or knob-and-tube wiring in the attic",
        body: "Old insulation crumbles, and knob-and-tube was never designed for insulation buried over it. Either condition deserves an electrician's assessment before insulation work.",
      },
      {
        title: "Frequent breaker trips across many circuits",
        body: "When the problem is everywhere, the wiring system itself — not one breaker — is the likely cause.",
      },
    ],
    process: [
      {
        title: "Assess and phase the work",
        body: "The electrician maps the existing wiring, identifies the wiring types present, and scopes the work in phases with safety-critical circuits first.",
      },
      {
        title: "Permit, then rewire room by room",
        body: "Permits are pulled where required. Work proceeds room by room so the home stays livable, with circuits tested as each section is completed.",
      },
      {
        title: "Inspect and document",
        body: "Inspections happen at the required stages, and the finished circuits are documented — panel schedule updated, new outlets and protection noted.",
      },
    ],
    costFactors: [
      "Size of the home and how much wiring must be replaced",
      "Access — attics, crawl spaces, and finished walls affect labor heavily",
      "Whether the panel and service also need upgrading",
      "Permit, inspection, and drywall repair after the electrical work",
    ],
    diy: {
      safe: [
        "Noting outlet types, flickering, and warm outlets room by room",
        "Photographing the panel schedule for the electrician",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Can aluminum wiring be fixed without a full rewire?",
        a: "Sometimes. Listed connectors and proper terminations can make aluminum connections safe without replacing every run, but the right answer depends on the condition of the wiring and connections. An electrician should inspect representative connections before recommending repair versus replacement.",
      },
      {
        q: "Will rewiring tear up all my walls?",
        a: "Not necessarily. Electricians fish cable through attics, crawl spaces, and existing cavities where possible, and cut access holes only where needed. Some drywall repair is normal on a rewire — the quote should say who handles it.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "smoke-carbon-monoxide-detectors",
      "outlet-switch-repair",
    ],
  },
  {
    slug: "outdoor-lighting",
    name: "Outdoor Lighting",
    category: "outdoor",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/outdoor-lighting.webp",
    seoTitle: "Outdoor Lighting in Palmetto, FL",
    metaDescription:
      "Outdoor lighting in Palmetto, FL. Landscape, security, and patio lighting wired for Gulf Coast weather by a local electrician.",
    h1: "Outdoor Lighting in Palmetto, FL",
    answer:
      "Outdoor lighting in Palmetto has to survive salt air, driving rain, and summer storms, so the fixtures, the wiring method, and the GFCI protection matter as much as the layout. An electrician plans the circuits for wet locations, uses fixtures rated for the exposure, and puts the controls — timers, photocells, or smart switches — where they are actually convenient to use.",
    intro: [
      "Landscape lighting, security lighting, and patio lighting are three different jobs that often get lumped together. Landscape lighting is low-voltage and layout-driven. Security lighting is about coverage and motion sensing. Patio and lanai lighting is about comfort — dimmable, warm, and glare-free.",
      "The Gulf Coast adds its own constraints. Salt air corrodes cheap fixtures and connections. Standing water after a storm finds any junction box that is not truly weatherproof. And a lanai or pool deck is a wet location by definition, so GFCI protection and proper covers are not optional extras.",
    ],
    signs: [
      {
        title: "Outdoor fixtures corrode or fill with water",
        body: "Corrosion and water inside a fixture mean the fixture or its seals were not rated for the exposure. Replacement should be with a fixture rated for wet locations and salt air.",
      },
      {
        title: "Landscape lights dim toward the end of the run",
        body: "Voltage drop along a long low-voltage run. The fix is a larger transformer, a different wire gauge, or splitting the run — not just brighter bulbs.",
      },
      {
        title: "You want lighting but have no outdoor circuit",
        body: "A new outdoor circuit with GFCI protection and in-use covers is the starting point. Extension cords through a window are not a lighting plan.",
      },
    ],
    process: [
      {
        title: "Plan by zone",
        body: "Paths, entries, landscape features, and security zones are planned separately, with the right fixture and brightness for each.",
      },
      {
        title: "Run wet-location circuits",
        body: "Circuits are run with GFCI protection, weatherproof boxes and in-use covers, and burial or conduit methods suited to the location.",
      },
      {
        title: "Aim, time, and test",
        body: "Fixtures are aimed at night where possible, timers or photocells are set, and every zone is tested in the dark before sign-off.",
      },
    ],
    costFactors: [
      "Number of fixtures and zones",
      "Whether a new outdoor circuit is needed",
      "Low-voltage versus line-voltage systems",
      "Trenching, conduit, and distance from the panel",
    ],
    diy: {
      safe: [
        "Choosing fixture styles and marking desired locations at dusk",
        "Noting which areas stay dark and which need security coverage",
      ],
      stop: [
        "Wiring outdoor fixtures without GFCI protection",
        "Burying cable at the wrong depth or without protection",
        "Installing fixtures not rated for wet locations",
      ],
    },
    faqs: [
      {
        q: "Do outdoor outlets need special covers?",
        a: "Yes. Outdoor outlets need weatherproof covers, and in-use covers where cords stay plugged in. A standard indoor cover on an outdoor outlet is not weatherproof and will let water into the box.",
      },
      {
        q: "Is low-voltage landscape lighting safer to install myself?",
        a: "Low-voltage lighting is lower risk than line-voltage work, but the transformer still connects to a line-voltage circuit, and that connection should be done properly. Many homeowners have the electrician set the transformer and circuit, then place fixtures themselves.",
      },
    ],
    related: [
      "lighting-installation",
      "outlet-switch-repair",
      "generator-transfer-switch",
    ],
  },
  {
    slug: "generator-transfer-switch",
    name: "Generator Transfer Switches",
    category: "outdoor",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/generator.webp",
    seoTitle: "Generator Transfer Switch Installation in Palmetto, FL",
    metaDescription:
      "Generator transfer switch installation in Palmetto, FL. Safe, code-compliant generator hookups for storm season, by a local electrician.",
    h1: "Generator Transfer Switch Installation in Palmetto, FL",
    answer:
      "A transfer switch is what makes a portable or standby generator safe to use with a home's wiring: it isolates the house from the utility feed so generator power cannot backfeed onto the grid, and it selects which circuits the generator powers. An electrician sizes the switch to the generator and the circuits you actually need during an outage — refrigeration, well or water, lights, and communications — and installs it with a permit where required.",
    intro: [
      "Storm season in Manatee County is the reason most homeowners ask about generators, and the transfer switch is the part that matters most for safety. Running a generator through extension cords is one thing; connecting it to the house wiring without a transfer switch or interlock is dangerous for utility workers and illegal in most jurisdictions.",
      "The choice is between a manual transfer switch — you start the generator and switch selected circuits over — and an interlock kit on the panel, which achieves the same isolation more simply where the panel allows it. A standby generator with an automatic switch is a larger project with its own fuel and placement requirements. The electrician should explain which option fits the generator you have or plan to buy, not sell the biggest one by default.",
    ],
    signs: [
      {
        title: "You own a generator but run cords through windows",
        body: "Cords are a stopgap. A transfer switch or interlock lets the generator power chosen circuits through the house wiring, safely and without open windows in a storm.",
      },
      {
        title: "You want the fridge, well, and lights on during an outage",
        body: "Those are exactly the circuits a transfer switch is sized for. The electrician totals their load against the generator's output to confirm what can run together.",
      },
      {
        title: "A previous owner left a generator inlet with no switch",
        body: "An inlet without a transfer switch or interlock is not a safe hookup. It should be inspected and completed before the next storm, not during one.",
      },
    ],
    process: [
      {
        title: "Size the switch to the generator and the loads",
        body: "Generator output and the circuits you need are matched, so the switch covers what matters without overloading the generator.",
      },
      {
        title: "Install with permit where required",
        body: "The switch or interlock is installed at the panel, the inlet is placed where the generator can run safely outdoors, and permits and inspections are handled.",
      },
      {
        title: "Test a real transfer",
        body: "The system is tested by actually transferring selected circuits to generator power and back, so the first real outage is not the first test.",
      },
    ],
    costFactors: [
      "Manual transfer switch versus interlock versus automatic switch",
      "Generator size and the number of circuits covered",
      "Distance from the panel to the generator inlet location",
      "Permit and inspection requirements",
    ],
    diy: {
      safe: [
        "Listing the circuits you need during an outage, in priority order",
        "Choosing a safe, ventilated generator location away from windows",
      ],
      stop: [
        "Backfeeding the house through a dryer outlet or any double-ended cord",
        "Running a generator in a garage or enclosed space",
        "Connecting a generator to house wiring without a transfer switch or interlock",
      ],
    },
    faqs: [
      {
        q: "What is the difference between a transfer switch and an interlock?",
        a: "Both isolate the house from the grid. A transfer switch feeds selected circuits from the generator through a separate panel. An interlock is a mechanical device on the main panel that prevents the main breaker and the generator breaker from being on at the same time. Which fits depends on the panel and the circuits needed.",
      },
      {
        q: "Can I run my whole house on a portable generator?",
        a: "Usually not at once. A portable generator has a limited output, so the transfer switch is sized for priority circuits — refrigeration, water, lights, and communications. A whole-house standby generator is a different, larger installation.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "outdoor-lighting",
      "whole-home-surge-protection",
    ],
  },
  {
    slug: "christmas-lighting-installation",
    name: "Christmas Lighting Services",
    category: "outdoor",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/outdoor-lighting.webp",
    seoTitle: "Christmas & Holiday Lighting Services in Palmetto, FL",
    metaDescription:
      "Christmas and holiday lighting electrical services in Palmetto, FL. Dedicated outdoor GFCI outlets, soffit receptacles, timers, and safe exterior circuits.",
    h1: "Christmas & Holiday Lighting Services in Palmetto, FL",
    answer:
      "Safe Christmas and holiday lighting starts with the power behind the display: dedicated exterior GFCI circuits, soffit or eaves outlets with weatherproof in-use covers, and properly rated timers or smart switches. An electrician installs the outdoor receptacles, checks total lighting load so breakers do not trip, and eliminates long, exposed extension cords across driveways and damp Florida lawns.",
    intro: [
      "Holiday lighting in Palmetto and along the Manatee River puts outdoor outlets and extension cords through heavy coastal humidity, evening dew, and afternoon rain. Most tripped breakers and dark displays happen because homeowners have to daisy-chain cords from a single garage or patio outlet that is already shared with other loads.",
      "Whether you are planning roofline C9 LEDs, palm tree wraps, yard displays, or permanent architectural trim lighting, an electrician can add dedicated GFCI-protected soffit outlets, weatherproof in-use covers, and astronomical timers so your display turns on and off automatically without overloaded cords.",
    ],
    signs: [
      {
        title: "Extension cords running through windows, doors, or across walkways",
        body: "Pinched cords and exposed plugs in damp grass are a shock and trip hazard. Dedicated soffit and yard outlets power displays right where they mount.",
      },
      {
        title: "Breakers or GFCI outlets tripping when holiday lights turn on",
        body: "Older exterior circuits often share power with garage or bathroom outlets. A dedicated lighting circuit keeps the display steady without tripping.",
      },
      {
        title: "No outlets near the roofline, eaves, or front palms",
        body: "Adding weatherproof soffit receptacles or pedestal outlets near trees and rooflines eliminates messy drop cords and makes decorating faster every year.",
      },
    ],
    process: [
      {
        title: "Plan outlet locations and total lighting load",
        body: "Your electrician maps out roofline, soffit, and landscape zones and calculates amperage so circuits are sized with comfortable headroom.",
      },
      {
        title: "Install GFCI-protected exterior & soffit outlets",
        body: "Weather-resistant receptacles with in-use bubble covers and corrosion-resistant hardware are wired for Florida's humid coastal air.",
      },
      {
        title: "Add timers, smart control, and test under load",
        body: "Programmable or dusk-to-dawn timers are set up and every GFCI circuit is tested under full display load before you hang a single strand.",
      },
    ],
    costFactors: [
      "Number of soffit, eaves, or yard outlets needed",
      "Whether a dedicated circuit from the panel is required",
      "Distance and routing through attic, soffits, or underground conduit",
      "Dusk-to-dawn timers, smart switches, or permanent track lighting power",
    ],
    diy: {
      safe: [
        "Using UL-listed outdoor LED strands rated for wet locations",
        "Plugging displays into existing GFCI-protected outlets with in-use covers",
      ],
      stop: [
        "Daisy-chaining multiple power strips or indoor extension cords outdoors",
        "Running cords through closed garage doors or windows that pinch insulation",
        "Adding soffit outlets or tapping into attic junction boxes without proper wiring",
      ],
    },
    faqs: [
      {
        q: "Can you install outlets in the soffit or eaves for Christmas lights?",
        a: "Yes. Soffit outlets are one of the cleanest upgrades for holiday lighting. They are GFCI-protected, tucked neatly under the eaves, and can be wired to an interior switch or timer so you never have to climb a ladder just to unplug lights.",
      },
      {
        q: "Do outdoor holiday lighting circuits require GFCI protection?",
        a: "Yes. Code requires GFCI protection and weather-resistant receptacles with weatherproof in-use covers for exterior outlets, which is especially important in Florida's damp, humid winters.",
      },
      {
        q: "Are LED Christmas lights less likely to trip my breaker?",
        a: "Yes. LED strands draw a fraction of the power of older incandescent bulbs, reducing circuit load and heat. However, water intrusion at cord connections can still trip a GFCI, which is why weatherproof connections and dedicated outlets matter.",
      },
    ],
    related: [
      "outdoor-lighting",
      "outlet-switch-repair",
      "lighting-installation",
    ],
  },
];
