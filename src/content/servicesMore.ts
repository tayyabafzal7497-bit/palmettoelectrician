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
      "whole-house-generator-installation",
      "electrical-panel-upgrades",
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
  {
    slug: "emergency-electrician",
    name: "Emergency Electrician",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: "2026-12-30",
    timelineOptions: TIMELINE,
    photo: "/photos/troubleshooting.webp",
    seoTitle: "Emergency Electrician in Palmetto, FL",
    metaDescription:
      "Emergency electrician help in Palmetto, FL for burning smells, sparking outlets, buzzing panels, and sudden power loss. Call (833) 588-3875 to be connected with an independent local electrician.",
    h1: "Emergency Electrician in Palmetto, FL",
    answer:
      "An electrical emergency is any sign that wiring or equipment is overheating, arcing, or failing in a way that could start a fire or shock someone: a burning smell, sparking, buzzing or heat at the panel, scorch marks, or a sudden loss of power to part of the house. If you see fire or smoke, leave and call 911 first. Otherwise, stop using the affected circuits if you can do so safely and call (833) 588-3875 — Palmetto Electrician connects you with an independent local electrician, and availability depends on the electricians serving your area at that moment.",
    intro: [
      "Most electrical problems can wait for a scheduled visit. A short list cannot. Heat, smell, sound, and visible damage are the warning signs that a connection or device is failing under load, and those faults tend to get worse, not better, the longer current flows through them. In Manatee County homes — older wiring near the river, salt-air corrosion on outdoor equipment, and panels working hard through long air-conditioning seasons — those signs deserve a prompt call rather than a wait-and-see weekend.",
      "Palmetto Electrician is a referral service, not an electrical contractor: the call connects you with an independent local electrician who sets their own schedule and prices. That means no honest page can promise a specific arrival time. What you can control is the first few minutes: get people away from the fault, stop feeding it power where that is safe to do from a switch or a breaker handle, and describe the symptoms clearly when you call so the electrician knows what they are walking into.",
    ],
    signs: [
      {
        title: "Burning smell, buzzing, or heat at the panel",
        body: "A hot, fishy, or burning-plastic smell near the breaker panel, a buzzing or sizzling sound, or a panel cover that feels warm points to an overheating connection inside. Do not open the panel. If a specific circuit is involved and you can switch its breaker off from the front without touching anything hot or damaged, do that, then call.",
      },
      {
        title: "Sparking or scorching at an outlet or switch",
        body: "Sparks when plugging something in, blackened outlet faces, or a switch that crackles means arcing at a loose or damaged connection. Stop using that outlet or switch, unplug anything connected to it if that is safe, and have it checked before it is used again.",
      },
      {
        title: "Half the house loses power, or lights surge and dim",
        body: "Losing one side of the house, or lights that brighten and dim as appliances run, can mean a failing service connection or a loose neutral — a fault that can damage appliances and overheat wiring. This is urgent even without a smell, and it is not fixed by resetting breakers repeatedly.",
      },
      {
        title: "A breaker that trips instantly, every time",
        body: "A breaker that will not stay on is usually seeing a short or ground fault. Resetting it again and again stresses the wiring. Leave it off, unplug what is on the circuit, and let an electrician find the fault with test equipment.",
      },
      {
        title: "Water where electricity lives",
        body: "A flooded garage, a leak dripping into a light fixture or panel, or storm damage that exposes wiring is an emergency. Keep clear of wet electrical equipment, do not touch switches with wet hands, and call the utility as well if the damage is at the meter or service drop.",
      },
    ],
    process: [
      {
        title: "Make it safe, then call",
        body: "Fire or smoke: leave and call 911. Otherwise stop using the affected outlet, switch, or circuit, switch the breaker off from the front only if that is clearly safe, and call (833) 588-3875 with the symptoms: what you smell, hear, or see, and when it started.",
      },
      {
        title: "The electrician finds the fault first",
        body: "An independent local electrician tests the circuit, the device, and the connections rather than guessing. The goal of the first visit is to make the home safe and identify the actual cause — a failed device, a loose connection, a damaged breaker, or a deeper wiring problem.",
      },
      {
        title: "Written scope before repair work",
        body: "Once the fault is found, the electrician explains the repair and quotes it in writing before starting, including whether a permit or inspection applies. Emergency make-safe work and the permanent repair are sometimes two steps; the quote should say which is which.",
      },
      {
        title: "Test under load before sign-off",
        body: "The repaired circuit is tested with its normal loads running, the panel is checked for heat or noise, and you are shown what was replaced and what to watch for over the next few days.",
      },
    ],
    costFactors: [
      "Whether the fault is a single device or connection, or runs deeper into the wiring or panel",
      "Time of day and how urgently an electrician must attend — after-hours work is priced by the electrician, so ask before they start",
      "Parts needed: breaker type, outlet or switch type, or panel components",
      "Whether the permanent repair needs a permit and inspection in Manatee County",
      "Access: attic, crawl space, or finished-wall work takes longer than an exposed panel or outlet",
    ],
    diy: {
      safe: [
        "Leaving the house and calling 911 if you see fire or smoke",
        "Stopping use of the affected outlet, switch, or circuit and unplugging devices if safe",
        "Switching a breaker off from the front of the panel when nothing is hot, wet, or damaged",
        "Noting the symptoms and timing to tell the electrician",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "What counts as an electrical emergency?",
        a: "Burning smells, sparking, buzzing or heat at the panel, scorch marks, water in electrical equipment, and sudden partial power loss with surging or dimming lights. A single dead outlet with no smell, heat, or noise is usually a scheduled repair, not an emergency — but when in doubt, describe the symptoms on the call and ask.",
      },
      {
        q: "How fast will an electrician arrive?",
        a: "Palmetto Electrician connects you with independent local electricians; each sets their own schedule, so arrival time depends on who is available in your part of Manatee County when you call. Anyone who guarantees a specific arrival window before knowing the job is guessing. If there is fire or smoke, call 911 first — that response does not wait on an electrician.",
      },
      {
        q: "Should I turn off the main breaker?",
        a: "If a fault is clearly getting worse — smell strengthening, visible sparking, heat spreading — and you can reach the main breaker safely with dry hands and a dry floor, switching it off stops current to the house circuits. Do not wade through water to reach a panel, do not open the panel cover, and do not touch anything that is hot or damaged. When unsure, leave and call for help from outside.",
      },
      {
        q: "Will the emergency visit fix everything in one trip?",
        a: "Often the fault is a device or connection that can be repaired on the spot. Sometimes the first visit makes the home safe and the permanent repair — a panel change, a rewired circuit, a service repair — is quoted and scheduled with permits. The electrician should tell you which situation you are in before work starts.",
      },
    ],
    related: [
      "troubleshooting-power-loss",
      "circuit-breaker-repair",
      "electrical-panel-upgrades",
    ],
  },
  {
    slug: "whole-house-generator-installation",
    name: "Whole-House Generator Installation",
    category: "installation",
    status: "PUBLISHED",
    updated: "2026-12-30",
    timelineOptions: TIMELINE,
    photo: "/photos/generator.webp",
    seoTitle: "Whole-House Generator Installation in Palmetto, FL",
    metaDescription:
      "Whole-house standby generator installation in Palmetto, FL: sizing, automatic transfer switch, fuel, permits, and placement for Manatee County storm season. Get a written quote.",
    h1: "Whole-House Generator Installation in Palmetto, FL",
    answer:
      "A whole-house generator is a permanently installed standby unit that starts automatically when utility power fails and powers the home through an automatic transfer switch. The installation is an electrical and siting project as much as a purchase: the generator must be sized to the loads you actually want to run, placed with code clearances from windows and doors, connected to a fuel supply, and permitted and inspected. An independent local electrician sizes, quotes, and installs the electrical side; the written quote should cover the unit, the switch, the pad or mounting, fuel work, and permits as one scope.",
    intro: [
      "In Palmetto and across Manatee County, the generator conversation usually starts after the first long outage of storm season — a fridge warming up, no air conditioning, and a portable unit that needs refueling in the rain. A standby whole-house generator answers that differently: it sits on a pad outside, watches the utility feed, and takes over on its own within seconds of an outage, then hands power back when the grid returns.",
      "This page is about the permanent installation. If you already own a portable generator and need a safe way to connect it to selected circuits, that is a smaller job — see the generator transfer switch page. A whole-house system is the larger project: bigger unit, automatic switch, fuel line or tank, and a load calculation that decides what the house can honestly run at once.",
    ],
    signs: [
      {
        title: "Outages regularly cost you food, work, or sleep",
        body: "If every storm season brings a multi-hour or multi-day outage — and with it a warm house and a spoiling fridge — a standby unit that starts itself removes the refueling and cord-running routine entirely.",
      },
      {
        title: "You need air conditioning or medical equipment backed up",
        body: "Central AC and powered medical equipment are the loads portable generators struggle with. A properly sized standby system with load management can carry them, which is a sizing conversation, not a guess.",
      },
      {
        title: "You are tired of running a portable in the rain",
        body: "Portables need a dry, ventilated spot, manual starting, and fuel every few hours. A standby generator on natural gas or propane removes most of that, and starts whether you are home or not.",
      },
      {
        title: "Your panel or service is being upgraded anyway",
        body: "Panel and service work is the natural moment to add the automatic transfer switch and any load-management equipment, since the electrician is already working at the service entrance.",
      },
    ],
    process: [
      {
        title: "Load calculation and sizing",
        body: "The electrician adds up the loads you want backed up — AC, refrigeration, water heating, well or pool pumps, lighting, and outlets — and sizes the generator and switch to that list. Sizing to the whole house on paper and sizing to what actually runs together are different numbers; the quote should show the load list it is based on.",
      },
      {
        title: "Placement, fuel, and permits",
        body: "The unit needs a level pad, code clearances from openings and property lines, and a fuel supply: natural gas where available, or a propane tank sized for the runtime you want. Manatee County permitting and inspection apply to the electrical and fuel work, and flood-zone placement rules can matter near the river and coast — the installer should address all of it in the quote.",
      },
      {
        title: "Switch, wiring, and startup",
        body: "The automatic transfer switch is installed at the service, the generator is wired and fueled, and the system is started and tested by simulating an outage: utility power is cut, the generator starts, the house transfers, and loads are checked under real conditions.",
      },
      {
        title: "Walkthrough and maintenance plan",
        body: "You are shown the controller, the exercise cycle that keeps the unit ready, what the fault indicators mean, and the maintenance the manufacturer requires — oil, filters, and battery checks on a schedule, whoever performs them.",
      },
    ],
    costFactors: [
      "Generator size, which follows the load list — backing up central AC is the biggest single driver",
      "Fuel type: existing natural gas service versus a new propane tank and line",
      "Distance from the gas meter or tank and from the electrical service to the pad",
      "Whether the panel or service must be upgraded to accept the transfer switch",
      "Pad, flood elevation, and clearance constraints on the lot",
      "Permit and inspection fees in Manatee County",
    ],
    diy: {
      safe: [
        "Listing the loads you want backed up, in priority order",
        "Checking whether your home has natural gas service and where the meter sits",
        "Noting flood history and the highest water you have seen on the lot",
      ],
      stop: [
        "Connecting any generator to house wiring without a transfer switch or interlock",
        "Running a generator in a garage, carport, or anywhere exhaust can enter the house",
        "Sizing or wiring a standby system, fuel line, or transfer switch yourself",
        "Backfeeding through a dryer outlet or any double-ended cord",
      ],
    },
    faqs: [
      {
        q: "Whole-house generator or portable with a transfer switch?",
        a: "A portable with a transfer switch covers priority circuits — fridge, lights, communications — for far less equipment, but you start it, fuel it, and manage loads by hand. A standby whole-house system starts itself, can carry air conditioning if sized for it, and runs on piped fuel. The honest comparison is convenience and capacity against a much larger installation; an electrician can quote both scopes so you can decide with real numbers from your own house.",
      },
      {
        q: "Will it run my whole house at once?",
        a: "Only if it is sized and load-managed for that. Most homes back up everything that matters rather than literally every circuit at full load simultaneously. The load calculation in the quote should state plainly what runs together and what the load-management equipment sheds when demand peaks.",
      },
      {
        q: "Where can the generator sit?",
        a: "On a level pad with manufacturer and code clearances from windows, doors, and vents — exhaust contains carbon monoxide, so placement is a safety decision, not a landscaping one. Flood elevation and setback rules can also apply in parts of Manatee County. The installer confirms the spot before the quote is final.",
      },
      {
        q: "What maintenance does a standby generator need?",
        a: "A weekly or biweekly self-exercise, plus scheduled oil, filter, spark plug, and battery service per the manufacturer. A generator that is never maintained is a generator that fails during the storm it was bought for, so ask what service plans the installer offers and what they include.",
      },
    ],
    related: [
      "generator-transfer-switch",
      "electrical-panel-upgrades",
      "whole-home-surge-protection",
    ],
  },
  {
    slug: "electrical-repair",
    name: "Electrical Repair",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: "2026-12-30",
    timelineOptions: TIMELINE,
    photo: "/photos/outlet-repair.webp",
    seoTitle: "Electrical Repair in Palmetto, FL",
    metaDescription:
      "Electrical repair in Palmetto, FL: dead outlets, faulty switches, flickering lights, and wiring faults diagnosed and repaired by an independent local electrician. Get a written quote.",
    h1: "Electrical Repair in Palmetto, FL",
    answer:
      "Electrical repair covers the faults that make a home's wiring misbehave without an obvious single cause: dead outlets, switches that buzz or fail, lights that flicker, circuits that lose power, and connections loosened by heat and time. The repair starts with diagnosis — testing the circuit to find where power stops or why it misbehaves — because replacing parts by guesswork leaves the real fault in the wall. An independent local electrician finds the cause, quotes the fix in writing, and tests the circuit under load before calling it done.",
    intro: [
      "Most repair calls in Palmetto homes start small: one outlet dead, one switch warm, one room's lights flickering when the AC starts. Small symptoms have a short list of usual causes — a tripped GFCI upstream, a failed device, a loose connection at a back-stabbed outlet, a breaker going bad — and a shorter list of causes that matter urgently, like a loose neutral or arcing connection. Telling those apart is the diagnostic work, and it is why repair pricing follows inspection rather than a phone guess.",
      "Age and environment shape what an electrician finds here. Older homes near the Manatee River may have ungrounded circuits, aluminum branch wiring from a specific building era, or panels that have run out of room. Coastal humidity corrodes outdoor and garage connections. A good repair addresses the cause in that context — and says plainly when a string of small faults is really one bigger conversation about the panel or the wiring.",
    ],
    signs: [
      {
        title: "An outlet or switch is dead, warm, or buzzing",
        body: "Warmth, buzzing, or a crackling switch means a connection is failing under load. Stop using it and have it replaced and the wiring checked — the device is often the symptom, not the whole problem.",
      },
      {
        title: "Lights flicker or dim when appliances start",
        body: "Occasional dimming when a large motor starts can be normal. Flickering across rooms, or lights that brighten as well as dim, points to a loose connection or neutral problem that needs prompt diagnosis.",
      },
      {
        title: "Part of a circuit works and part does not",
        body: "When half a room or one wall loses power while the breaker stays on, the break is usually at a device or junction along the run. An electrician traces the circuit device by device to find where power stops.",
      },
      {
        title: "The same fault keeps coming back",
        body: "A GFCI that trips weekly, a breaker that trips on the same load, or an outlet that fails again after replacement means the cause was never found. Repeated symptoms deserve testing, not another like-for-like swap.",
      },
    ],
    process: [
      {
        title: "Describe the symptoms",
        body: "When you call, say what stopped working, when it started, and whether there is smell, heat, or noise. That sorts urgent faults from scheduled repairs and helps the electrician arrive with the right devices and test gear.",
      },
      {
        title: "Diagnose before replacing",
        body: "The electrician tests voltage and continuity along the circuit, checks the panel and the devices on the run, and finds the actual break or fault. You get the cause in plain language before any repair is quoted.",
      },
      {
        title: "Written quote, then repair",
        body: "The fix — a device, a connection, a breaker, a section of wiring — is quoted in writing with parts and labor scope. If diagnosis uncovers a bigger issue, like a panel problem behind the small fault, that is quoted separately so you can decide.",
      },
      {
        title: "Test under real load",
        body: "The repaired circuit is run with its normal loads, GFCI and AFCI protection is tested where present, and the work area is left labeled and tidy.",
      },
    ],
    costFactors: [
      "Diagnosis time: a fault at the first device checked versus one buried mid-run in finished walls",
      "Parts: standard devices versus GFCI, AFCI, smart, or weather-resistant types",
      "Whether wiring must be repaired or replaced, not just the device on the wall",
      "Access: attic, crawl space, or cutting and patching finished surfaces",
      "Whether the fault traces back to the panel, which becomes panel work",
    ],
    diy: {
      safe: [
        "Checking whether a GFCI upstream has tripped and resetting it once",
        "Resetting a tripped breaker once after unplugging the load",
        "Noting which outlets, switches, and rooms are affected for the electrician",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Can you quote my repair over the phone?",
        a: "Not honestly, beyond explaining what affects the price. A dead outlet can be a tripped GFCI, a failed device, or a broken connection three devices upstream, and those are different jobs. An electrician diagnoses first, then quotes the actual repair in writing before starting it.",
      },
      {
        q: "Is a flickering light an emergency?",
        a: "One lamp flickering is usually the bulb or the fixture. Flickering across several rooms, especially with dimming and brightening as appliances run, can mean a loose neutral or service connection and should be checked promptly. Add a burning smell, heat, or buzzing and it moves to emergency — stop using the affected circuits and call.",
      },
      {
        q: "Why did the new outlet fail again?",
        a: "Usually because the device was replaced without finding why it failed: a loose or overheated connection, an overloaded circuit, moisture in the box, or aluminum wiring landed on a device not rated for it. A repair that tests the circuit and checks the connections lasts; a swap alone often does not.",
      },
      {
        q: "Do repairs need a permit?",
        a: "Like-for-like device replacement generally does not. New circuits, panel work, and service changes generally do in Manatee County. The electrician quoting the job confirms which side of that line your repair falls on.",
      },
    ],
    related: [
      "outlet-switch-repair",
      "troubleshooting-power-loss",
      "circuit-breaker-repair",
    ],
  },
  {
    slug: "electrical-inspection",
    name: "Electrical Inspection",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: "2026-12-30",
    timelineOptions: TIMELINE,
    photo: "/photos/panel-upgrade.webp",
    seoTitle: "Electrical Inspection in Palmetto, FL",
    metaDescription:
      "Home electrical inspection in Palmetto, FL: panel, wiring, GFCI and AFCI protection, and safety issues checked and reported in writing by an independent local electrician.",
    h1: "Electrical Inspection in Palmetto, FL",
    answer:
      "A home electrical inspection is a systematic check of the panel, circuits, devices, and protection in a house, reported in writing with issues ranked by urgency. Homeowners order one before buying or selling, after an insurance question about the panel, when a home is decades old and never checked, or before adding a large load like an EV charger. The electrician inspects and reports; any repairs are quoted separately, so the report is advice you can act on rather than a sales list.",
    intro: [
      "Electrical problems hide better than most: behind panel covers, inside junction boxes, and in attics nobody visits. An inspection brings the visible evidence together — panel brand and condition, breaker types, grounding and bonding, GFCI and AFCI protection where code expects it, signs of heat or corrosion, and the state of outdoor equipment that Gulf Coast weather works on year-round.",
      "In Palmetto's housing mix that check matters in both directions. Older homes may still have fuse boxes, ungrounded outlets, or panels from brands electricians flag on sight. Newer subdivisions may have a full panel with no room for the EV charger or workshop circuit the owner is planning. Either way, a written report turns guesswork into a sequenced list: fix now for safety, plan soon, and leave alone.",
    ],
    signs: [
      {
        title: "You are buying or selling a home",
        body: "A general home inspection flags electrical concerns but rarely opens the panel or tests circuits in depth. A dedicated electrical inspection tells a buyer what they are actually inheriting and gives a seller a repair list before it becomes a negotiation surprise.",
      },
      {
        title: "Your insurer asked about the panel",
        body: "Insurers increasingly ask about panel age and brand, fuse boxes, and aluminum wiring. An electrician's written report documents what is actually installed, and quotes any required change separately.",
      },
      {
        title: "The home is decades old and never checked",
        body: "Connections loosen with heat cycles, devices wear out, and previous owners' DIY work accumulates. A periodic inspection catches the warm outlet, the double-tapped breaker, and the missing GFCI before they announce themselves.",
      },
      {
        title: "You are planning a large new load",
        body: "An EV charger, hot tub, workshop, or addition starts with knowing the service size and panel capacity. Inspecting first prevents buying equipment the house cannot yet support.",
      },
    ],
    process: [
      {
        title: "Panel and service check",
        body: "The electrician examines the service entrance, meter, panel brand and condition, breaker types and sizing, grounding and bonding, and looks for heat damage, corrosion, double-tapped breakers, and unlabelled or overloaded circuits.",
      },
      {
        title: "Circuits, devices, and protection",
        body: "Outlets and switches are sampled and tested, GFCI protection is checked in kitchens, bathrooms, garages, and outdoors, AFCI protection is verified where required, and detectors, outdoor equipment, and visible attic or garage wiring are reviewed.",
      },
      {
        title: "Written report, ranked by urgency",
        body: "Findings come back in writing, sorted into safety issues to fix now, code and protection gaps to plan, and observations to monitor. Each item says what was found and where, in plain language.",
      },
      {
        title: "Repairs quoted separately",
        body: "Any work the report recommends is quoted as its own written scope. You can have the same electrician do it, get another quote, or phase it — the report is yours either way.",
      },
    ],
    costFactors: [
      "Home size and the number of panels, subpanels, and circuits to check",
      "Age of the home and how much undocumented work must be traced",
      "Whether testing beyond visual inspection is needed, such as load checks for a planned EV charger",
      "Access to attics, crawl spaces, and outbuildings with their own wiring",
      "Report detail required, for example for an insurer or a real-estate transaction",
    ],
    diy: {
      safe: [
        "Testing GFCI outlets with their test buttons and resetting them",
        "Pressing detector test buttons and noting detector ages",
        "Listing known issues — dead outlets, warm switches, past trips — for the electrician",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Is this the same as a county permit inspection?",
        a: "No. A county inspection verifies permitted work against code at specific stages of a project. A home electrical inspection is a private, whole-system check you order for your own information — buying, selling, insurance, or peace of mind — and it produces a written report rather than a pass-or-fail permit sign-off.",
      },
      {
        q: "What does the report include?",
        a: "The panel and service condition, breaker and wiring issues found, GFCI and AFCI protection status, detector and outdoor-equipment observations, and each finding ranked by urgency with a plain-language explanation. Repairs are quoted separately so the report stands on its own.",
      },
      {
        q: "How often should a home be inspected?",
        a: "There is no single rule. Sensible triggers are buying or selling, an insurer's question, a home passing a few decades without a check, adding a large load, or noticing recurring symptoms like trips and flicker. Older wiring and coastal corrosion argue for not letting it go indefinitely.",
      },
      {
        q: "Will the inspection find everything?",
        a: "It finds what is visible and testable without opening walls: panel condition, device and protection status, signs of heat, corrosion, and improper work. Wiring fully concealed in finished walls cannot be certified from an inspection, and an honest report says so rather than promising certainty it cannot deliver.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "circuit-breaker-repair",
      "smoke-carbon-monoxide-detectors",
    ],
  },
];
