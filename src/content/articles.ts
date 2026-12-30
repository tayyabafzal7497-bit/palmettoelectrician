import type { Article } from "./types";

/**
 * Informational guides — cost, problem and how-to intent.
 * Business-model rules (call brand for LeadSmart buyers) apply:
 * no claims of Palmetto Electrician's own crews, licenses, trucks or reviews.
 * Cost guides explain factors only — never dollar figures.
 */
export const articles: Article[] = [
  {
    slug: "breaker-keeps-tripping",
    title: "Why Does My Breaker Keep Tripping in Palmetto, FL?",
    category: "Problem guides",
    status: "PUBLISHED",
    seoTitle: "Why Does My Breaker Keep Tripping? | Palmetto Electrician",
    metaDescription:
      "A breaker that keeps tripping is usually an overload, a failing breaker, or a fault on the circuit. Learn how to tell which one — and when to call an electrician.",
    answer:
      "A breaker trips to protect its circuit, so a breaker that keeps tripping is doing its job — the question is what it is protecting against. Most cases are one of three things: too much load on the circuit, a breaker that is failing, or a fault in the wiring or a connected device. The pattern of when it trips usually tells you which one.",
    sections: [
      {
        heading: "What the tripping pattern tells you",
        body: [
          "If the breaker trips when two specific things run together — a space heater and a hair dryer, a microwave and a toaster — the circuit is overloaded. The fix is splitting the load across circuits, not a bigger breaker.",
          "If it trips at random times with normal loads, the breaker itself may be failing, or a connection may be loosening with heat. If it trips the instant it is reset, with nothing new plugged in, it is usually seeing a short or ground fault, and it should not be forced back on.",
        ],
        list: [
          "Trips with two appliances together: overload",
          "Trips at random on normal loads: failing breaker or loose connection",
          "Trips instantly on reset: short or ground fault — call an electrician",
        ],
      },
      {
        heading: "What to check before calling",
        body: [
          "Unplug everything on the circuit, reset the breaker once, and plug things back in one at a time. If one device trips it every time, that device is the problem. If the breaker trips with nothing plugged in, the problem is the breaker or the wiring, and that is an electrician's job.",
          "Check whether a GFCI is involved. In kitchens, bathrooms, garages, and outdoor areas, a tripped GFCI upstream can kill several outlets at once, and the fix is resetting the GFCI — not replacing the breaker.",
        ],
      },
      {
        heading: "What an electrician does differently",
        body: [
          "An electrician tests the breaker, measures the load on the circuit, and checks the wiring for faults before replacing anything. That matters because the three causes have three different fixes — splitting a circuit, replacing a breaker with the exact matching type, or finding and repairing a fault — and guessing wrong wastes money or leaves a hazard in place.",
          "In Palmetto's older homes, the answer is sometimes bigger than one breaker: a panel with no free slots, or circuits that were never split properly in the first place. In that case the electrician should explain the panel conversation honestly, not just sell a breaker swap.",
        ],
      },
      {
        heading: "When to call, and when to stop",
        body: [
          "Call an electrician promptly if the breaker buzzes, feels hot, smells of burning, or trips instantly on reset. Stop resetting a breaker that trips repeatedly — each reset on a fault stresses the wiring. And never replace a breaker with a larger size to stop the tripping: the breaker protects the wire, and a bigger breaker lets that wire overheat.",
        ],
      },
    ],
    services: ["circuit-breaker-repair", "troubleshooting-power-loss"],
    relatedArticles: ["gfci-outlets-explained", "panel-upgrade-signs"],
    photo: "/photos/troubleshooting.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
  {
    slug: "gfci-outlets-explained",
    title: "GFCI Outlets Explained: Where They Belong and Why They Trip",
    category: "Problem guides",
    status: "PUBLISHED",
    seoTitle: "GFCI Outlets Explained | Palmetto Electrician",
    metaDescription:
      "GFCI outlets protect against shock in kitchens, bathrooms, garages, and outdoors. Learn where they belong, why they trip, and when a trip means a real fault.",
    answer:
      "A GFCI outlet protects people from shock by cutting power in a fraction of a second when it detects current leaking to ground — the kind of leak that happens when electricity finds a path through water or a person. They belong in kitchens, bathrooms, garages, laundry rooms, and outdoors, and a GFCI that trips is usually doing exactly what it was installed to do.",
    sections: [
      {
        heading: "Where GFCIs belong",
        body: [
          "Current code requires GFCI protection in kitchens (countertop outlets), bathrooms, garages, laundry areas, crawl spaces, and all outdoor outlets, plus near sinks and wet bars. In older Palmetto homes, those rooms often predate the requirement, which is why outlet upgrades in a kitchen or bath remodel usually include GFCI protection even when the homeowner only asked for a new outlet.",
          "One GFCI can protect several downstream outlets on the same circuit. That is why a dead outlet in a bathroom is sometimes fixed by resetting a GFCI in the garage — the bathroom outlet was downstream of it all along.",
        ],
      },
      {
        heading: "Why a GFCI trips",
        body: [
          "A GFCI trips on tiny current differences — as little as a few milliamps — which is far below what a breaker trips on. Common causes are moisture in an outdoor outlet, a damaged appliance cord, or a device that is itself failing. In Gulf Coast humidity, outdoor GFCIs trip more often simply because moisture gets into boxes and covers.",
          "If a GFCI trips with nothing plugged in, the device or the circuit is the problem, not an appliance. If it trips only when one appliance runs, that appliance is the prime suspect — try it on a non-GFCI circuit briefly to confirm, then repair or replace it.",
        ],
        list: [
          "Moisture in an outdoor or garage outlet",
          "A nicked or damaged appliance cord",
          "A failing GFCI device itself",
          "A genuine ground fault in wiring or a connected device",
        ],
      },
      {
        heading: "GFCI versus AFCI, in plain terms",
        body: [
          "A GFCI protects people from shock. An AFCI protects against arc faults — damaged wiring that arcs and can start a fire — and it is required on most bedroom and living-area circuits. They solve different problems, and many modern breakers and outlets combine both protections. If you are unsure which protection a circuit has, an electrician can check the breaker and device types.",
        ],
      },
      {
        heading: "When to call an electrician",
        body: [
          "Call if a GFCI will not reset with everything unplugged, if it trips repeatedly after replacement, or if you find two-prong outlets in a kitchen or bathroom that have never had GFCI protection. An electrician can add protection correctly — including on ungrounded circuits, where a GFCI provides shock protection even without a ground wire.",
        ],
      },
    ],
    services: ["outlet-switch-repair", "troubleshooting-power-loss"],
    relatedArticles: ["breaker-keeps-tripping", "panel-upgrade-signs"],
    photo: "/photos/outlet-repair.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
  {
    slug: "panel-upgrade-signs",
    title: "7 Signs Your Palmetto Home Needs a Panel Upgrade",
    category: "Cost guides",
    status: "PUBLISHED",
    seoTitle: "7 Signs You Need a Panel Upgrade | Palmetto Electrician",
    metaDescription:
      "Fuse box, full panel, frequent trips, or dimming lights? Seven honest signs a Palmetto home needs a panel upgrade — and what the upgrade actually involves.",
    answer:
      "The clearest signs a home needs a panel upgrade are a fuse box, a panel with no free slots, frequent breaker trips, or a panel brand electricians no longer trust. Any one of those is worth an electrician's inspection; two or more together usually mean the panel, not a single breaker, is the problem.",
    sections: [
      {
        heading: "The seven signs",
        body: [
          "Start with the panel itself. A fuse box cannot be expanded and often cannot support modern loads. A panel with every slot full — or filled with tandem breakers stacked to make room — has no capacity left for an EV charger, a new AC, or a kitchen circuit.",
        ],
        list: [
          "A fuse box instead of a breaker panel",
          "No free breaker slots, or heavy use of tandem breakers",
          "Breakers that trip frequently on normal loads",
          "A panel brand with known safety problems",
          "Lights that dim across rooms when large appliances start",
          "A warm, buzzing panel, or any burning smell near it",
          "A home addition, EV charger, or pool that needs new circuits",
        ],
      },
      {
        heading: "What an upgrade actually involves",
        body: [
          "The electrician inspects the panel, meter, and grounding, calculates the home's loads, and quotes the panel size and breaker types in writing. Power is shut off at the meter for the swap — usually a few hours — then the new panel is installed, circuits are relabeled, and everything is tested. Where a permit is required, it is pulled before work starts and inspected after.",
          "In Palmetto, the service itself sometimes needs upgrading too, not just the panel. A 100-amp service feeding a modern household with central air, an electric range, and an EV charger may need to go to 200 amps, and that changes the scope and the quote. An honest quote says which one you need and why.",
        ],
      },
      {
        heading: "What an upgrade costs — the factors, not a price",
        body: [
          "Panel size and amperage, the condition of the meter and service entrance, whether the service must be upgraded, permit and inspection fees, and how many circuits need rework all move the price. Any quote that gives a single number without inspecting the panel is guessing. Get the scope in writing: panel size, breaker types, permit handling, and what happens if the service also needs work.",
        ],
      },
    ],
    services: ["electrical-panel-upgrades", "circuit-breaker-repair"],
    relatedArticles: ["panel-upgrade-cost-factors", "breaker-keeps-tripping"],
    photo: "/photos/panel-upgrade.webp",
    published: "2026-10-31",
    updated: "2026-10-31",
    reviewedBy: null,
  },
];
