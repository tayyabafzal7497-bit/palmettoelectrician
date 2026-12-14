/**
 * Palmetto Electrician — core service content.
 * Business model: call brand for LeadSmart buyers. Copy must NEVER claim
 * Palmetto Electrician's own electricians, crews, trucks, dispatchers,
 * licenses, offices or reviews. Use "an electrician" / "the electrician".
 * Cost sections explain factors only — no dollar amounts.
 * Safety note: electrical work inside a panel or on live circuits is not
 * a DIY job. Every service page says so plainly.
 */
import type { Service, ServiceCategory } from "./types";

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "safety-repair",
    name: "Safety & Repair",
    blurb:
      "Panels, breakers, outlets and faults — the work that keeps a home safe when power misbehaves.",
    photo: "/photos/breaker-repair.webp",
  },
  {
    slug: "installation",
    name: "Installation",
    blurb:
      "Fans, lighting, EV chargers and generators installed to code, with the circuit capacity checked first.",
    photo: "/photos/lighting.webp",
  },
  {
    slug: "home-systems",
    name: "Home Systems",
    blurb:
      "Wiring, surge protection and detectors — the systems behind the walls that protect the whole house.",
    photo: "/photos/ev-charger.webp",
  },
  {
    slug: "outdoor",
    name: "Outdoor & Specialty",
    blurb:
      "Outdoor lighting, pool equipment circuits and transfer switches built for Gulf Coast weather.",
    photo: "/photos/outdoor-lighting.webp",
  },
];

const TIMELINE = ["As soon as possible", "Within a month", "Just planning ahead"];
const UPDATED = "2026-10-31";

const DIY_STOP = [
  "Opening a breaker panel or working on live circuits",
  "Replacing a breaker with a different type or size",
  "Running new circuits or extending wiring",
  "Any work where you smell burning, see scorching, or feel heat",
];

export const services: Service[] = [
  {
    slug: "electrical-panel-upgrades",
    name: "Electrical Panel Upgrades",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/panel-upgrade.webp",
    seoTitle: "Electrical Panel Upgrades in Palmetto, FL",
    metaDescription:
      "Electrical panel upgrades in Palmetto, FL. Replace an aging, full, or unsafe panel with capacity for today's loads. Get a written quote.",
    h1: "Electrical Panel Upgrades in Palmetto, FL",
    answer:
      "A panel upgrade replaces an aging, full, or unsafe breaker panel with a modern panel that has room for today's loads — air conditioning, EV charging, and kitchen appliances. An electrician first checks the service size, the condition of the existing panel, and what the home actually needs, then quotes the panel, breakers, and any service work as one written scope.",
    intro: [
      "Palmetto homes span several building eras, from older riverside houses to newer subdivisions, and their panels tell that story. Some still run on fuse boxes or panels from brands electricians no longer trust. Others are simply full: every breaker slot is taken, so a new appliance, a workshop, or an EV charger has nowhere to go.",
      "A panel upgrade is not a cosmetic job. The electrician shuts off power at the meter, replaces the panel and breakers, labels every circuit, and tests the system before power comes back. Because the work touches the service entrance, it usually needs a permit and an inspection — the electrician handling the job should explain that process before quoting, not after.",
    ],
    signs: [
      {
        title: "Breakers trip often, or the panel feels warm",
        body: "Frequent trips can mean circuits are overloaded, but a warm panel, a buzzing sound, or a burning smell means something is wrong inside the panel itself. Stop using the affected circuits and call an electrician.",
      },
      {
        title: "You still have a fuse box",
        body: "Fuse boxes are not automatically dangerous, but they cannot keep up with modern loads, and insurance companies often ask about them. An upgrade replaces fuses with breakers and gives each circuit its own protection.",
      },
      {
        title: "There is no room for a new circuit",
        body: "If every slot is full — or filled with tandem breakers stacked to make room — a new EV charger, AC unit, or kitchen circuit needs a bigger panel, not another workaround.",
      },
      {
        title: "Lights dim when a big appliance starts",
        body: "Dimming when the AC or dryer kicks on can point to a loose connection or an undersized service. An electrician can test whether the panel or the service itself is the bottleneck.",
      },
    ],
    process: [
      {
        title: "Load check and quote",
        body: "The electrician inspects the panel, meter, and grounding, adds up the home's loads, and quotes the panel size, breaker types, and permit work in writing.",
      },
      {
        title: "Permit and power shutoff",
        body: "Where a permit is required, it is pulled before work starts. Power is shut off at the meter for the swap, so plan for a few hours without electricity.",
      },
      {
        title: "Panel swap and labeling",
        body: "The old panel comes out, the new panel goes in, circuits are reconnected and labeled, and every circuit is tested before the power is restored.",
      },
      {
        title: "Inspection and walkthrough",
        body: "The work is inspected where required, and the electrician walks you through the new panel — what each breaker feeds and what to do if one trips.",
      },
    ],
    costFactors: [
      "Panel size and amperage — a larger service costs more in panel, breakers, and service work",
      "Condition of the meter, service entrance cable, and grounding",
      "Whether the service itself must be upgraded, not just the panel",
      "Permit and inspection fees in Manatee County",
      "How many circuits must be reworked, relabeled, or brought up to current code",
    ],
    diy: {
      safe: [
        "Resetting a tripped breaker once, after unplugging the overloaded item",
        "Writing down which breaker feeds which room for the electrician",
        "Noting any burning smell, buzzing, or warmth and passing it on",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "How do I know if I need a panel upgrade or just a new breaker?",
        a: "A single failing breaker is a repair; a full panel, a fuse box, a panel from a brand with known problems, or a panel with no free slots is an upgrade conversation. An electrician can tell you which one after inspecting the panel — a quote should say which work is actually needed and why.",
      },
      {
        q: "Will my power be off all day?",
        a: "Power is off during the swap itself, usually a few hours, and the electrician should tell you the expected window before work starts. Plan around it: charge phones, keep the fridge closed, and avoid scheduling it on the hottest day you can.",
      },
      {
        q: "Does a panel upgrade need a permit in Palmetto?",
        a: "Panel work that changes the service generally needs a permit and inspection in Manatee County. The electrician doing the job should handle the permit and explain the inspection step in the quote.",
      },
    ],
    related: [
      "circuit-breaker-repair",
      "troubleshooting-power-loss",
      "whole-home-surge-protection",
    ],
  },
  {
    slug: "circuit-breaker-repair",
    name: "Circuit Breaker Repair",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/breaker-repair.webp",
    seoTitle: "Circuit Breaker Repair in Palmetto, FL",
    metaDescription:
      "Circuit breaker repair in Palmetto, FL. Breakers that trip, buzz, or won't reset — diagnosed by a local electrician, fixed with the right breaker type.",
    h1: "Circuit Breaker Repair in Palmetto, FL",
    answer:
      "A breaker that trips repeatedly, buzzes, feels hot, or will not reset is telling you something: either the circuit is overloaded, the breaker itself is failing, or there is a fault on the circuit. An electrician tests the breaker and the circuit before replacing anything, because swapping in a bigger breaker to stop the tripping is dangerous and against code.",
    intro: [
      "Breakers are the home's first line of defense. They trip when a circuit draws too much current or when a fault appears, and that tripping is the system working — not failing. The problem starts when a breaker trips for no clear reason, trips the moment it is reset, or shows signs of heat damage.",
      "The fix depends on the cause. An overloaded circuit may need loads split across circuits. A breaker that trips instantly may be protecting you from a short or ground fault. A breaker that is physically damaged needs the exact replacement type for that panel — breakers are not interchangeable across brands, and the wrong one can fail to protect the circuit at all.",
    ],
    signs: [
      {
        title: "A breaker trips again and again",
        body: "One trip after a space heater and a hair dryer run together is an overload. Repeated trips on a normal load point to a failing breaker or a fault on the circuit.",
      },
      {
        title: "The breaker will not stay on",
        body: "A breaker that trips the instant it is reset is usually seeing a short or ground fault. Do not hold it on or tape it — that defeats the protection it exists to provide.",
      },
      {
        title: "Buzzing, heat, or a burning smell at the panel",
        body: "These are stop-and-call signs. A loose connection or a damaged breaker can overheat, and the panel should not be opened by a homeowner to investigate.",
      },
      {
        title: "One breaker feeds half the house",
        body: "Older homes often have too few circuits. If the kitchen, living room, and a bedroom all die together, the circuit layout itself may need attention, not just the breaker.",
      },
    ],
    process: [
      {
        title: "Test, don't guess",
        body: "The electrician checks the breaker, the load on the circuit, and the wiring for faults before deciding whether the breaker, the circuit, or the load is the problem.",
      },
      {
        title: "Match the breaker to the panel",
        body: "Replacement breakers are matched to the panel brand and type, including AFCI or GFCI protection where current code requires it.",
      },
      {
        title: "Verify under load",
        body: "After replacement, the circuit is tested under its normal load to confirm it holds — not just that it switches on.",
      },
    ],
    costFactors: [
      "Whether the problem is the breaker alone or a fault on the circuit",
      "Breaker type — standard, GFCI, AFCI, or dual-function breakers differ",
      "Panel brand and availability of the correct replacement",
      "Whether the circuit needs to be split or rewired to fix an overload",
    ],
    diy: {
      safe: [
        "Resetting a tripped breaker once, after removing the overload",
        "Noting which outlets and lights go out when it trips",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Can I just replace a breaker with a bigger one so it stops tripping?",
        a: "No. A breaker protects the wiring on its circuit, and a bigger breaker lets that wiring carry more current than it is rated for. That is a fire risk. If a circuit keeps tripping, the load or the fault needs fixing, not a bigger breaker.",
      },
      {
        q: "What is the difference between a GFCI and an AFCI breaker?",
        a: "A GFCI breaker protects people from shock by tripping on tiny ground faults — it is required in kitchens, bathrooms, garages, and outdoor areas. An AFCI breaker protects against arc faults that can start fires, and it is required on most bedroom and living-area circuits. Many modern breakers combine both.",
      },
    ],
    related: [
      "electrical-panel-upgrades",
      "troubleshooting-power-loss",
      "outlet-switch-repair",
    ],
  },
  {
    slug: "outlet-switch-repair",
    name: "Outlet & Switch Repair",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/outlet-repair.webp",
    seoTitle: "Outlet & Switch Repair in Palmetto, FL",
    metaDescription:
      "Outlet and switch repair in Palmetto, FL. Dead outlets, loose plugs, flickering switches, and GFCI problems fixed by a local electrician.",
    h1: "Outlet & Switch Repair in Palmetto, FL",
    answer:
      "A dead outlet, a plug that falls out, a switch that crackles, or a GFCI that will not reset usually comes down to a loose connection, a worn device, or a fault upstream. An electrician traces the circuit first, because the outlet that stopped working is not always the one with the problem — especially in older homes where several outlets share one run.",
    intro: [
      "Outlets and switches are the parts of a home's electrical system you touch every day, and they wear out. Plugs loosen their grip, contacts corrode in Gulf Coast humidity, and backstabbed connections — wires pushed into the back of a device instead of screwed down — loosen over years of heating and cooling.",
      "In Palmetto homes, GFCI protection matters more than most people realize. Kitchens, bathrooms, garages, laundry rooms, and outdoor outlets need GFCI protection, and a GFCI that keeps tripping may be protecting you from a real fault in a damp location, not just being temperamental.",
    ],
    signs: [
      {
        title: "Plugs fall out or feel loose",
        body: "Worn contacts grip poorly, which causes arcing and heat. A loose outlet is a replacement job, not a nuisance to live with.",
      },
      {
        title: "An outlet is dead but the breaker is fine",
        body: "The fault may be at an upstream GFCI, a loose connection in another box, or a failed device. Tracing the circuit finds it without guessing.",
      },
      {
        title: "A switch crackles, sparks, or feels warm",
        body: "Crackling or warmth at a switch means a loose or damaged connection. Stop using it and have it checked — switches should be silent and cool.",
      },
      {
        title: "A GFCI trips and will not reset",
        body: "First check whether another GFCI upstream has tripped. If the device itself will not reset with nothing plugged in, the device or the circuit needs an electrician.",
      },
    ],
    process: [
      {
        title: "Trace the circuit",
        body: "The electrician finds what feeds the dead or faulty device, including upstream GFCIs and shared runs.",
      },
      {
        title: "Replace with the right device",
        body: "Worn outlets and switches are replaced with the correct type — GFCI where required, tamper-resistant where code calls for it, and properly torqued screw connections.",
      },
      {
        title: "Test every outlet on the run",
        body: "Each outlet on the circuit is tested, not just the one that failed, so a second loose connection does not surface a week later.",
      },
    ],
    costFactors: [
      "How many devices on the circuit need replacement",
      "GFCI or AFCI device requirements for the location",
      "Whether the fault is at the device or upstream in the wiring",
      "Access — boxes buried behind built-ins or tile take longer",
    ],
    diy: {
      safe: [
        "Resetting a GFCI with the reset button, once, after unplugging everything on it",
        "Testing which outlets are on the same circuit and noting the pattern",
      ],
      stop: [
        "Removing an outlet or switch cover to work on live wiring",
        "Replacing a GFCI or AFCI device yourself without testing it after",
        "Using a three-prong adapter to bypass a missing ground",
      ],
    },
    faqs: [
      {
        q: "Why does my bathroom GFCI keep tripping?",
        a: "A GFCI trips on tiny current leaks to ground, which are common in damp rooms. A hair dryer with a nicked cord, moisture in an outdoor outlet on the same circuit, or a failing GFCI device itself can all cause it. If it trips with nothing plugged in, the device or circuit needs checking.",
      },
      {
        q: "Are two-prong outlets in an older home a problem?",
        a: "Two-prong outlets usually mean there is no grounding conductor in that circuit. A GFCI outlet can provide shock protection on an ungrounded circuit, but it does not create a true ground. An electrician can explain the options for the specific circuit, including rewiring.",
      },
    ],
    related: [
      "circuit-breaker-repair",
      "troubleshooting-power-loss",
      "lighting-installation",
    ],
  },
  {
    slug: "troubleshooting-power-loss",
    name: "Troubleshooting & Power Loss",
    category: "safety-repair",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/troubleshooting.webp",
    seoTitle: "Troubleshooting & Power Loss in Palmetto, FL",
    metaDescription:
      "Power loss troubleshooting in Palmetto, FL. Partial outages, flickering lights, and dead circuits traced to the cause by a local electrician.",
    h1: "Troubleshooting & Power Loss in Palmetto, FL",
    answer:
      "When part of a house loses power, or lights flicker across several rooms, the cause is usually a tripped breaker, a failed GFCI, a loose connection, or — less often — a problem with the utility feed. An electrician works from the panel outward, testing each step, because guessing at the panel or swapping breakers at random wastes time and can hide a real fault.",
    intro: [
      "Partial power loss is confusing because it rarely looks like a single failure. Half the kitchen goes dark, the lights in two rooms flicker when the AC starts, or one bedroom's outlets die while everything else works. Each pattern points somewhere different, and the pattern is the diagnosis.",
      "Start with the simple checks: is it one circuit or several, did a GFCI trip, and is the outage affecting neighbors too? If neighbors are out, the problem is likely the utility feed, and the utility should be called first. If it is only your home, an electrician traces from the panel to the fault.",
    ],
    signs: [
      {
        title: "Half the house is out, the rest is fine",
        body: "A whole section out at once often means a main breaker, a lost leg of service, or a failed connection at the panel or meter. This is not a single-outlet problem.",
      },
      {
        title: "Lights flicker when big appliances start",
        body: "Brief dimming can be normal, but flickering across rooms, or lights that pulse steadily, points to a loose neutral or a service problem that needs prompt attention.",
      },
      {
        title: "One room's outlets die together",
        body: "A shared circuit with a failed device or loose connection upstream. The dead outlets are the symptom; the fault is usually somewhere else on the run.",
      },
      {
        title: "Power comes and goes on its own",
        body: "Intermittent power is a loose connection until proven otherwise. Heat expands and contracts connections, so the fault can appear and vanish with temperature.",
      },
    ],
    process: [
      {
        title: "Map the outage",
        body: "The electrician maps exactly what is out, what is dim, and what works — that map narrows the fault to a circuit, a panel section, or the service.",
      },
      {
        title: "Test from the panel outward",
        body: "Voltage is checked at the panel, then at each device on the affected circuit, until the point where power stops is found.",
      },
      {
        title: "Fix the cause, not the symptom",
        body: "A loose connection is re-terminated, a failed device is replaced, and the circuit is re-tested under load before the job is called done.",
      },
    ],
    costFactors: [
      "How quickly the fault can be located — intermittent faults take longer",
      "Whether the fault is a device, a connection, or wiring damage",
      "Whether the problem is inside the home or at the meter/service",
      "Whether additional circuits need work once the fault is found",
    ],
    diy: {
      safe: [
        "Checking whether neighbors have power too",
        "Resetting a tripped breaker once and noting which rooms it feeds",
        "Resetting a tripped GFCI once, with loads unplugged",
      ],
      stop: DIY_STOP,
    },
    faqs: [
      {
        q: "Should I call the power company or an electrician first?",
        a: "If neighbors are out, or the whole house is out with no tripped breaker, call the utility first — the problem is likely on their side. If only part of the house is affected, or breakers and GFCIs are fine, call an electrician.",
      },
      {
        q: "Is flickering lights an emergency?",
        a: "Flickering across several rooms, especially with a burning smell, buzzing at the panel, or heat, should be treated as urgent: turn off the affected circuits if you can do so safely and call an electrician promptly. A single flickering bulb is usually just the bulb.",
      },
    ],
    related: [
      "circuit-breaker-repair",
      "electrical-panel-upgrades",
      "outlet-switch-repair",
    ],
  },
  {
    slug: "ceiling-fan-installation",
    name: "Ceiling Fan Installation",
    category: "installation",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/ceiling-fan.webp",
    seoTitle: "Ceiling Fan Installation in Palmetto, FL",
    metaDescription:
      "Ceiling fan installation in Palmetto, FL. Fans hung on fan-rated boxes, wired for separate light and fan control, by a local electrician.",
    h1: "Ceiling Fan Installation in Palmetto, FL",
    answer:
      "A ceiling fan needs a fan-rated box anchored to framing, not just the light-fixture box that was already there. An electrician checks the box and the circuit, wires the fan for the controls you want — wall switch, remote, or both — and balances it, so the fan runs quietly instead of wobbling.",
    intro: [
      "In Florida, ceiling fans are not decoration; they run most of the year, and a fan on a light-only box is a common problem in older homes. Light boxes are rated for the weight of a fixture, not for the vibration and torque of a spinning fan. Over time the box loosens, the fan wobbles, and the wiring takes stress it was not built for.",
      "A proper installation starts in the ceiling, not at the fan. If the existing box is not fan-rated, it is replaced with one braced to the joists, often from above or through a retrofit brace. Then the wiring is checked: a fan with a light needs a way to control both, whether that is two switches, a remote, or a single switch with a pull chain.",
    ],
    signs: [
      {
        title: "A fan wobbles or clicks",
        body: "Wobble usually means a loose or non-fan-rated box, unbalanced blades, or a downrod problem. A fan that moves at the ceiling needs attention before it gets worse.",
      },
      {
        title: "You want a fan where a light used to be",
        body: "The wiring is usually already there, but the box almost certainly is not fan-rated. The box swap is the job, not just hanging the fan.",
      },
      {
        title: "The fan and light share one switch and you want separate control",
        body: "Separate control may need an extra switch leg or a remote receiver. An electrician can tell you which option your wiring supports without opening walls unnecessarily.",
      },
    ],
    process: [
      {
        title: "Check the box and the circuit",
        body: "The electrician verifies the box is fan-rated and braced, and that the circuit has capacity for the fan and light.",
      },
      {
        title: "Mount, wire, and balance",
        body: "The fan is mounted to the rated box, wired for the chosen controls, and balanced so it runs smoothly at every speed.",
      },
      {
        title: "Test every speed and control",
        body: "Light, fan speeds, direction, and remote or wall controls are all tested before the electrician leaves.",
      },
    ],
    costFactors: [
      "Whether the existing box is fan-rated or must be replaced and braced",
      "Fan size, height, and whether a longer downrod is needed",
      "Wiring for separate fan and light control",
      "Access — vaulted ceilings and finished attics add time",
    ],
    diy: {
      safe: [
        "Choosing the fan and its location",
        "Checking the ceiling height and clearance for the fan size",
      ],
      stop: [
        "Hanging a fan on a light-fixture box",
        "Wiring a fan to a dimmer switch not rated for fans",
        "Working on ceiling wiring without confirming the circuit is off",
      ],
    },
    faqs: [
      {
        q: "Can any light fixture box hold a ceiling fan?",
        a: "No. A fan-rated box is marked for fan support and is braced to framing. A standard light box is not, and a fan hung on one can loosen over time. If the box is not marked fan-rated, it should be replaced.",
      },
      {
        q: "Do I need a new switch for a ceiling fan?",
        a: "Not always. Many fans come with a remote that controls both fan and light from one switch. If you want separate wall switches for fan and light, the wiring may need an additional switch leg — an electrician can check what is already in the wall.",
      },
    ],
    related: [
      "lighting-installation",
      "outlet-switch-repair",
      "wiring-rewiring",
    ],
  },
  {
    slug: "lighting-installation",
    name: "Lighting Installation",
    category: "installation",
    status: "PUBLISHED",
    updated: UPDATED,
    timelineOptions: TIMELINE,
    photo: "/photos/lighting.webp",
    seoTitle: "Lighting Installation in Palmetto, FL",
    metaDescription:
      "Lighting installation in Palmetto, FL. Recessed lights, chandeliers, under-cabinet lighting, and dimmers installed by a local electrician.",
    h1: "Lighting Installation in Palmetto, FL",
    answer:
      "Good lighting installation is about the circuit as much as the fixture: the right fixture for the ceiling, a dimmer matched to the bulb type, and a circuit that is not already loaded. An electrician checks the ceiling structure, the wiring, and the load before hanging anything, so a chandelier or a row of recessed lights works the first time and stays working.",
    intro: [
      "Lighting changes how a room feels, but the work behind it is electrical: cutting into ceilings, running cable, setting boxes, and matching dimmers to LEDs. The two most common mistakes are a dimmer that is not rated for LED bulbs — which causes flicker and buzz — and recessed lights placed without checking what is above the ceiling.",
      "In Palmetto's newer subdivisions, recessed lighting and under-cabinet lighting are common upgrades. In older homes, the job is often about bringing a room up to date: replacing a single center fixture with layered lighting, or adding switched outlets and dimmers that the original wiring never had.",
    ],
    signs: [
      {
        title: "LEDs flicker or buzz on a dimmer",
        body: "The dimmer and the bulbs are mismatched. An LED-rated dimmer, and bulbs on its compatibility list, fix most flicker without rewiring.",
      },
      {
        title: "A room has one fixture and dark corners",
        body: "Layered lighting — recessed lights plus task lighting — needs new circuits or switch legs. An electrician can plan the layout before cutting anything.",
      },
      {
        title: "You want a heavy chandelier or pendant",
        body: "Heavy fixtures need a rated box braced to framing, just like a ceiling fan. The weight rating matters more than the look of the fixture.",
      },
    ],
    process: [
      {
        title: "Plan the layout and the load",
        body: "Fixture positions, switch locations, and dimmer types are planned, and the circuit load is checked before work starts.",
      },
      {
        title: "Set boxes and run cable",
        body: "Boxes are set and braced where needed, cable is run to each fixture and switch, and connections are made to code.",
      },
      {
        title: "Install, aim, and test dimming",
        body: "Fixtures are installed and aimed, and every dimmer is tested through its full range with the actual bulbs installed.",
      },
    ],
    costFactors: [
      "Number of fixtures and whether new circuits or switch legs are needed",
      "Fixture weight and ceiling access — vaulted or finished ceilings add time",
      "Dimmer type and whether existing dimmers must be replaced for LEDs",
      "Whether the work is new construction, remodel, or retrofit into finished walls",
    ],
    diy: {
      safe: [
        "Choosing fixtures and bulb color temperature",
        "Noting which switches control which lights for the electrician",
      ],
      stop: [
        "Cutting into ceilings without checking for wiring, plumbing, or ductwork above",
        "Installing a heavy fixture on a light-only box",
        "Wiring a dimmer not rated for the bulb type",
      ],
    },
    faqs: [
      {
        q: "Why do my LED lights flicker when dimmed?",
        a: "Most LED flicker comes from an old dimmer designed for incandescent bulbs. LED-rated dimmers switch differently, and using one — plus bulbs the dimmer maker lists as compatible — fixes the majority of flicker cases.",
      },
      {
        q: "Can recessed lights be added to a finished ceiling?",
        a: "Yes, in most cases, using retrofit cans that fit through a cut hole. The electrician checks joist spacing, insulation contact ratings, and what is above the ceiling before cutting, and plans the circuit load for the full row.",
      },
    ],
    related: [
      "ceiling-fan-installation",
      "outlet-switch-repair",
      "outdoor-lighting",
    ],
  },
];
