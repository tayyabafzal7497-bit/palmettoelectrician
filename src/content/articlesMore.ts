import type { Article } from "./types";

/**
 * Additional guides — merged with articles.ts by the content loader.
 * Same rules: call brand for LeadSmart buyers, cost factors only, no invented prices.
 */
export const moreArticles: Article[] = [
  {
    slug: "hurricane-electrical-prep",
    title: "Preparing Your Palmetto Home's Electrical System for Hurricane Season",
    category: "Problem guides",
    status: "PUBLISHED",
    seoTitle: "Hurricane Electrical Prep for Palmetto Homes | Palmetto Electrician",
    metaDescription:
      "Before storm season: surge protection, a generator plan, and an outdoor equipment check. What to do before a storm — and what never to do during one.",
    answer:
      "Hurricane electrical prep comes down to three things done before a storm: surge protection at the panel, a safe generator plan with a transfer switch or interlock, and an outdoor equipment check for corrosion and water entry. Everything else — and especially anything involving the panel or the meter — should be finished well before a storm is forecast, because electricians and inspectors are booked solid once one is.",
    sections: [
      {
        heading: "Surge protection first",
        body: [
          "Florida lightning and storm-related utility switching are the most common surge sources, and a panel-mounted surge device is the first layer of defense for the whole house. It does not stop a direct strike, but it greatly reduces damage from the nearby strikes and switching surges that storms bring regularly.",
          "Check the device's status indicator before storm season. A spent surge device looks identical to a working one from the outside — only the indicator tells you it has absorbed its last surge.",
        ],
      },
      {
        heading: "A generator plan, not just a generator",
        body: [
          "A generator without a transfer switch or interlock is not a plan — it is a hazard. Backfeeding through a dryer outlet can energize utility lines and injure line workers, and it is illegal in most jurisdictions. The safe options are a manual transfer switch, a panel interlock, or an automatic standby system, installed and tested before storm season.",
          "Test the whole setup before the first storm: start the generator, transfer the priority circuits, and transfer back. The first real outage should not be the first test.",
        ],
        list: [
          "Refrigeration and food safety",
          "Well pump or water supply, if applicable",
          "Lights and phone charging",
          "Medical equipment, if any — plan this first, with the utility notified",
        ],
      },
      {
        heading: "Outdoor equipment check",
        body: [
          "Walk the outdoor equipment before storm season: disconnects, meter hardware, outdoor outlets and covers, pool equipment circuits, and landscape lighting transformers. Salt air and rain corrode and loosen these faster than indoor equipment, and a storm finds every weak cover and seal.",
          "Trim trees away from the service drop if you can do so safely — but never trim near power lines yourself. That is utility work, and the utility should be called for anything near the drop.",
        ],
      },
      {
        heading: "During and after the storm",
        body: [
          "During a storm, do not touch the panel, the meter, or any outdoor equipment, and never run a generator in a garage or enclosed space — carbon monoxide kills quietly. After a storm, if water reached outlets, the panel, or appliances, do not restore power to those circuits until an electrician has checked them. Floodwater in electrical equipment is not a wait-and-see problem.",
        ],
      },
    ],
    services: ["whole-home-surge-protection", "generator-transfer-switch"],
    relatedArticles: ["panel-upgrade-signs", "breaker-keeps-tripping"],
    photo: "/photos/generator.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
  {
    slug: "ev-charger-home-guide",
    title: "EV Charger at Home: What Palmetto Homeowners Should Know First",
    category: "Cost guides",
    status: "PUBLISHED",
    seoTitle: "EV Charger at Home: What to Know First | Palmetto Electrician",
    metaDescription:
      "EV charger circuits, panel capacity, and load calculations explained — the questions to ask before buying a charger or booking an install.",
    answer:
      "Before buying an EV charger, the question to answer is capacity: what your home draws at peak, what the charger will add, and whether the panel and service can carry both. A load calculation answers that in numbers, and it should come before the charger purchase — not after — because it determines whether you need a simple circuit, load management, or a panel upgrade.",
    sections: [
      {
        heading: "Level 1 versus Level 2, honestly",
        body: [
          "Level 1 charging uses a regular outlet and adds only a few miles of range per hour — enough for a short daily commute, frustrating for anything more. Level 2 charging uses a dedicated 240-volt circuit and typically restores a full overnight charge. Most homeowners who buy an EV end up wanting Level 2 within weeks, which is why planning for it up front saves a second job.",
        ],
      },
      {
        heading: "The load calculation, in plain terms",
        body: [
          "An electrician adds up the home's major loads — air conditioning, water heating, range, dryer, pool equipment — and compares the total against the service size. The charger is a continuous load, which means it counts more heavily than an appliance that cycles on and off. If the total fits with headroom, the circuit is straightforward. If it does not, the options are a lower charger setting, a load-management device, or a service upgrade, and the electrician should explain the trade-offs of each.",
        ],
      },
      {
        heading: "What the install actually involves",
        body: [
          "A dedicated circuit is run from the panel to the charger location, on its own breaker, with a permit and inspection where required. The charger is either hardwired or plugged into a dedicated receptacle, depending on the model. The distance from the panel matters: a garage charger next to the panel is a short job, while a charger on the far side of the house is a longer run with larger wire.",
        ],
      },
      {
        heading: "Cost factors, not a price",
        body: [
          "Distance from the panel, whether the panel has capacity, charger amperage, hardwired versus plug-in, and permit requirements all move the price. A quote should name the circuit size, the breaker type, and whether any panel work is included — if it does not, ask before agreeing.",
        ],
      },
    ],
    services: ["ev-charger-installation", "electrical-panel-upgrades"],
    relatedArticles: ["panel-upgrade-signs", "hurricane-electrical-prep"],
    photo: "/photos/ev-charger.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
  {
    slug: "led-lighting-upgrade",
    title: "Switching to LED Lighting: Dimming, Color, and What to Avoid",
    category: "How-to guides",
    status: "PUBLISHED",
    seoTitle: "Switching to LED Lighting: Dimming & Color | Palmetto Electrician",
    metaDescription:
      "LED lighting upgrades explained: dimmer compatibility, color temperature, and the mistakes that cause flicker — plus when to call an electrician.",
    answer:
      "The two things that make or break an LED upgrade are dimmer compatibility and color temperature. An old dimmer designed for incandescent bulbs will make LEDs flicker or buzz, and the wrong color temperature will make a room feel cold or dingy regardless of brightness. Get those two right and the rest — fixtures, layout, and controls — follows naturally.",
    sections: [
      {
        heading: "Dimmer compatibility first",
        body: [
          "LEDs draw far less power than incandescent bulbs, and old dimmers need a minimum load to switch cleanly. Below that load, LEDs flicker, buzz, or drop out at low dimming levels. The fix is an LED-rated dimmer, ideally one whose maker lists your specific bulbs as compatible. If flicker persists after a dimmer swap, the bulbs themselves are the next suspect — not all LEDs dim well, even from good brands.",
        ],
      },
      {
        heading: "Color temperature, room by room",
        body: [
          "Color temperature is measured in kelvins. Warm white (around 2700K) suits living rooms and bedrooms. Neutral white (around 3000–3500K) suits kitchens and bathrooms. Cool white (4000K and up) suits garages and workspaces but feels harsh in a living room. Mixing temperatures in one open space is the most common mistake — it makes the room feel inconsistent even when every bulb is bright.",
        ],
        list: [
          "Living rooms and bedrooms: warm white, about 2700K",
          "Kitchens and bathrooms: neutral white, about 3000–3500K",
          "Garages and workshops: cool white, 4000K and up",
          "One open space: one temperature throughout",
        ],
      },
      {
        heading: "When the upgrade needs an electrician",
        body: [
          "Swapping bulbs needs no one. Replacing dimmers, adding recessed lights, or changing fixtures does — especially where the ceiling must be cut, a heavy fixture needs a rated box, or the circuit load changes. An electrician also checks something homeowners miss: whether the existing dimmers are on circuits shared with fans or other loads that affect dimming performance.",
        ],
      },
    ],
    services: ["lighting-installation", "ceiling-fan-installation"],
    relatedArticles: ["gfci-outlets-explained", "ev-charger-home-guide"],
    photo: "/photos/lighting.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
];
