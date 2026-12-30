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
    services: ["whole-house-generator-installation", "generator-transfer-switch"],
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
  {
    slug: "panel-upgrade-cost-factors",
    title: "What Affects the Cost of an Electrical Panel Upgrade in Palmetto, FL?",
    category: "Cost guides",
    status: "PUBLISHED",
    seoTitle: "Panel Upgrade Cost Factors | Palmetto Electrician",
    metaDescription:
      "No two panel upgrades quote the same. The factors that move the price in Palmetto, FL — service size, meter and grounding condition, permits, and circuit work — explained without invented figures.",
    answer:
      "A panel upgrade quote is built from the panel itself, the condition of everything attached to it, and the paperwork around it. The biggest factors are whether the service size must increase or the panel can be replaced like-for-like, the state of the meter, service entrance cable, and grounding, how many circuits need rework, and Manatee County permit and inspection requirements. Any figure quoted without seeing your panel is a guess; a written quote after inspection names the panel size, breaker types, and permit handling so you can compare scopes, not just totals.",
    sections: [
      {
        heading: "Why panel upgrade quotes vary so much between houses",
        body: [
          "Two homes on the same Palmetto street can receive very different quotes for what sounds like the same job. One has a modern service entrance, a sound meter base, and a panel that simply ran out of slots; the other has a corroded meter, an undersized service, and grounding that predates current code. The panel on the wall is only part of the scope, and the invisible parts are where quotes diverge.",
          "That is also why comparing totals without comparing scopes misleads. A lower quote may assume the existing service stays, reuse breakers, or leave permit handling vague. A higher quote may include a service increase, new grounding, and AFCI or GFCI breakers where current code requires them. The sections below break the quote into its real components so you can see what you are actually being asked to pay for.",
        ],
      },
      {
        heading: "Factor 1: panel-only swap versus service upgrade",
        body: [
          "The single biggest fork in the road is whether the electrical service — the capacity coming from the utility through the meter — is adequate for the home, or must grow. Replacing a full or aging panel while keeping the same service size is the smaller job. Increasing the service means a larger panel, heavier service entrance cable, possibly a new meter base, coordination with the utility for disconnect and reconnect, and more inspection steps.",
          "Homes adding an EV charger, a workshop, a hot tub, or a larger air conditioner often discover the service question at the same time as the panel question. An electrician should do a load calculation — adding up what the home actually draws — rather than upsizing by default or, worse, installing a bigger panel on a service that cannot feed it. Ask to see the load calculation behind the quote; it is the document that justifies the size being sold.",
        ],
        list: [
          "Panel-only replacement: same service size, new panel and breakers",
          "Service upgrade: larger service, new entrance cable and possibly meter base, utility coordination",
          "Subpanel addition: sometimes the honest answer when the main panel is sound but full",
        ],
      },
      {
        heading: "Factor 2: the condition of the meter, entrance cable, and grounding",
        body: [
          "Coastal Florida is hard on service equipment. Salt air corrodes meter bases and panel enclosures, especially on homes near the river and bay, and a panel change is often the moment that corrosion is discovered. If the meter base is deteriorated or the service entrance cable insulation is cracked and sun-damaged, replacing them during the panel job is usually required rather than optional — and it is far cheaper to do while the power is already off and the electrician is already there.",
          "Grounding is the other quiet line item. Older homes may have a single ground rod, a water-pipe ground that plumbing work has since interrupted, or bonding that does not meet current code. Bringing grounding and bonding up to standard is part of a compliant panel job, and a quote that ignores it may simply be leaving it for the inspector to flag.",
        ],
      },
      {
        heading: "Factor 3: breakers, protection, and circuit rework",
        body: [
          "Breakers are not interchangeable across panel brands, and a new panel means new breakers matched to it. Where current code requires AFCI protection on living-area circuits or GFCI protection in wet locations, those breakers cost more than standard ones, and a panel full of them moves the total. Tandem breakers stacked into the old panel to save space may not be permitted in the new one, which affects the panel size needed.",
          "Then there is the wiring itself. Circuits may be too short to reach the new panel neatly, insulation may be brittle, or past work may have landed two circuits on one breaker. Each circuit that needs extending, re-landing, or correcting adds labor. A careful quote counts the circuits and says how they will be handled; a vague one discovers them mid-job.",
        ],
      },
      {
        heading: "The cost factors at a glance",
        body: [
          "The table below ranks the usual factors by how much they tend to move a quote, and what to ask so each one is settled before work starts rather than during it.",
        ],
        table: {
          headers: ["Factor", "How it moves the quote", "Ask the electrician"],
          rows: [
            ["Service size increase", "Largest single driver: heavier cable, possible meter base, utility coordination", "Show me the load calculation behind the size"],
            ["Meter and entrance condition", "Corrosion or damaged cable adds replacement while power is off", "Is the meter base being reused or replaced, and why"],
            ["Grounding and bonding", "Older grounding brought to current code adds materials and labor", "What grounding work is included in the scope"],
            ["Breaker types", "AFCI and GFCI breakers cost more than standard breakers", "Which circuits get which protection, per code"],
            ["Circuit count and rework", "Short, damaged, or double-tapped circuits add labor per circuit", "How many circuits, and what rework is assumed"],
            ["Permits and inspection", "County fees plus the electrician's time for both visits", "Who pulls the permit and schedules inspection"],
            ["Access and location", "Tight closets, exterior walls, and relocating the panel add labor", "Does the panel stay in place or move"],
          ],
        },
      },
      {
        heading: "Factor 4: permits, inspection, and utility coordination",
        body: [
          "Panel work that changes the service generally needs a permit and inspection in Manatee County, and the utility must disconnect and reconnect power for service work. Permit fees themselves are usually a modest part of the total; the scheduling around them — inspection windows, utility appointments, a day planned without power — is where the real cost in time sits. A quote should state who pulls the permit, who schedules the inspection, and how long the home will be without electricity.",
          "Be wary of any quote that treats permits as optional or suggests skipping inspection to save money. Unpermitted panel work surfaces later: at resale, at an insurance claim, or when the next electrician opens the panel and finds work nobody signed off. The permit is also your evidence that an inspector checked the installation.",
        ],
      },
      {
        heading: "Factor 5: access, location, and timing",
        body: [
          "A panel on an open garage wall is a different job from one in a tight closet, behind finished drywall, or on an exterior wall with corroded conduit. Relocating a panel to meet working-clearance rules adds circuit extensions for every run. Timing matters too: scheduling during storm season, when every electrician in Manatee County is booked, rarely helps a quote, and emergency panel failures — a panel that is hot, buzzing, or smelling of burning — remove the option of shopping at leisure, which is one more reason to replace a failing panel before it fails.",
        ],
      },
      {
        heading: "How to compare two panel upgrade quotes fairly",
        body: [
          "Put the scopes side by side, not just the totals. Both quotes should name the panel size and brand class, the breaker types and counts, whether the service size changes, what happens to the meter base and grounding, who handles permits and the utility, and how long power will be off. Where one quote is silent on an item the other includes, ask why before assuming the cheaper one is better value.",
          "Palmetto Electrician connects homeowners with independent local electricians; the electrician who inspects your panel sets their own price and puts it in writing. Get the scope in writing, verify the electrician's license and insurance details directly with them, and never pay the full amount before the work is done and inspected where inspection applies.",
        ],
        list: [
          "Panel size and the load calculation behind it",
          "Breaker types: standard, AFCI, and GFCI counts",
          "Meter base, entrance cable, and grounding: reused or replaced",
          "Permit, inspection, and utility coordination: who does what",
          "Expected power-off window and what happens if inspection requires changes",
        ],
      },
    ],
    faqs: [
      {
        q: "Why won't anyone give me a panel upgrade price over the phone?",
        a: "Because the price depends on things only an inspection reveals: service size, meter and grounding condition, circuit count and state, and whether protection requirements change the breaker list. A phone figure is either padded to cover surprises or lowballed to win the visit. A written quote after inspection, with the scope itemized, is the number you can rely on.",
      },
      {
        q: "Is a bigger panel always better?",
        a: "No. The panel and service should match the home's calculated load with reasonable room to grow. Oversizing beyond that buys capacity you may never use, while undersizing leaves no room for the EV charger or workshop you are planning. The load calculation, not a rule of thumb, should drive the size.",
      },
      {
        q: "What makes one quote much lower than another?",
        a: "Usually scope: reusing a deteriorated meter base, skipping grounding work, standard breakers where code expects AFCI or GFCI protection, or leaving permits out. Compare itemized scopes line by line and ask about every difference before choosing.",
      },
      {
        q: "How long will my power be off during a panel upgrade?",
        a: "Typically the swap itself takes a few hours, with utility disconnect and reconnect and inspection scheduled around it. The electrician should give you the expected window in advance so you can plan for refrigeration, work, and Florida heat.",
      },
    ],
    services: ["electrical-panel-upgrades", "electrical-inspection"],
    relatedArticles: ["panel-upgrade-signs", "breaker-keeps-tripping"],
    editorialNote:
      "Palmetto Electrician connects homeowners with independent local electricians. The electricians who respond are independent businesses who perform the work, set their own prices, and are responsible for their own licensing, certifications and insurance. Verify any electrician's license and insurance before work begins.",
    photo: "/photos/panel-upgrade.webp",
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "burning-smell-from-breaker-panel",
    title: "Burning Smell From the Breaker Panel: What to Do Right Now",
    category: "Problem guides",
    status: "PUBLISHED",
    seoTitle: "Burning Smell From Breaker Panel | Palmetto Electrician",
    metaDescription:
      "A burning or fishy smell at the breaker panel means something is overheating. The safe steps to take now, what causes it, and when to call 911 versus an electrician in Palmetto, FL.",
    answer:
      "A burning smell from a breaker panel — often described as hot plastic, fishy, or like burning dust that does not fade — means a connection or component inside is overheating, and it should be treated as urgent. If you see fire or smoke, leave the house and call 911. Otherwise, stop using heavy loads on the affected circuits, switch off the involved breaker from the front of the panel only if that is clearly safe, do not open the panel cover, and call an electrician promptly: (833) 588-3875 connects you with an independent local electrician in the Palmetto area.",
    sections: [
      {
        heading: "First: the safe steps, in order",
        body: [
          "Safety comes before diagnosis, and none of the steps below require opening anything. The panel cover stays on. Work inside a panel — touching breakers beyond their front handles, tightening connections, inspecting bus bars — is electrician work, full stop, because parts of a panel remain live even with the main breaker off.",
          "Start by checking for fire or smoke. Flames, visible smoke, or a smell rapidly getting stronger means leave, get everyone out, and call 911 from outside; firefighters would rather arrive to a small problem than a large one. If there is no fire or smoke, reduce the load: switch off the air conditioner, dryer, oven, and other heavy appliances, especially on circuits you suspect. If one breaker is buzzing, hot to the touch on its front face, or clearly the source, switch that breaker off by its handle if you can do so with dry hands on a dry floor and nothing is sparking or damaged. If you are unsure which circuit is involved or anything feels unsafe, leave the breakers alone and call.",
        ],
        list: [
          "Fire or smoke: leave and call 911 first, electrician second",
          "No fire: turn off heavy appliances, especially on suspect circuits",
          "Switch the involved breaker off from the front only if clearly safe — dry hands, dry floor, no sparking",
          "Do not open the panel cover, and do not keep resetting a tripping breaker",
          "Call an electrician promptly and describe the smell, sound, and heat",
        ],
      },
      {
        heading: "What the smell actually is",
        body: [
          "Electrical burning smells have a recognizable character. Overheating wire insulation and plastic components produce a hot, chemical, sometimes fishy odor that is quite different from burnt food or a dusty heater starting for the season. That distinction matters: a brief dusty smell when heating first runs in winter is common and fades in minutes, while a panel smell persists, returns under load, or strengthens — and it localizes at the panel rather than at a vent.",
          "The smell is a symptom of heat where heat should not be. Electrical connections are supposed to carry current with minimal resistance; when a connection loosens, corrodes, or is overloaded, resistance rises, and the connection itself becomes a small heater inside the panel. Insulation and plastic nearby begin to cook, which is what you smell — and left alone, that heat damages more insulation and can eventually ignite surrounding material.",
        ],
      },
      {
        heading: "The usual causes an electrician finds",
        body: [
          "Most panel smells trace to a short list of faults. A loose breaker connection or a breaker failing internally overheats at its contact points. A loose lug where the service or a branch circuit lands does the same at larger scale. Corrosion — a real factor in Manatee County homes near the river and bay, where salt air reaches outdoor and garage panels — raises resistance at connections until they heat under normal load. An overloaded circuit running for hours, such as a space heater or a struggling air conditioner, can cook a marginal connection that held for years.",
          "Older panels add their own entries to the list. Panels from certain discontinued brands are known among electricians for breakers that fail to trip or connections that degrade, which is why an inspection often turns a smell call into a panel conversation. Aluminum branch wiring, present in some homes from a specific building era, needs connections and devices rated for it; landed on the wrong terminals, it loosens and overheats over time. None of these causes can be confirmed from outside the panel — which is precisely why the cover stays on until an electrician with test equipment opens it.",
        ],
        table: {
          headers: ["What you notice", "What it often means", "Urgency"],
          rows: [
            ["Burning or fishy smell at the panel, no smoke", "Overheating connection, breaker, or lug inside the panel", "Urgent: reduce load, call an electrician promptly"],
            ["Smell plus buzzing, sizzling, or a warm panel cover", "Arcing or a connection failing under load", "Urgent: switch off the involved breaker if safe, call now"],
            ["Visible smoke, sparks, or flames", "Active electrical fire", "Leave and call 911"],
            ["Smell only when one appliance runs", "That circuit or device is overheating under its load", "Stop using it, call before using it again"],
            ["Brief dusty smell from vents, fading in minutes", "Dust on heating elements at season start", "Monitor; if it localizes at the panel, treat as urgent"],
            ["Scorch marks on an outlet or switch, with smell", "Arcing at a loose or damaged device connection", "Stop using it, call an electrician"],
          ],
        },
      },
      {
        heading: "What not to do",
        body: [
          "Do not open the panel to look. The parts that overheat are behind the cover, alongside bus bars that stay live even with the main breaker off, and a homeowner inspection adds risk without adding information an electrician can use. Do not tighten anything, swap breakers, or spray anything into the panel. Do not keep resetting a breaker that trips — each reset on a fault drives current through the failing connection again. And do not talk yourself out of it because the smell faded: overheating connections often smell strongest under heavy load, so a quiet panel at midnight can be a hot panel when the air conditioner, dryer, and oven run together the next afternoon.",
        ],
      },
      {
        heading: "What the electrician does",
        body: [
          "An electrician starts by listening to your description — when the smell appears, what was running, whether there is sound or heat — then opens the panel safely and inspects for discoloration, melted insulation, corrosion, and loose or damaged connections. Thermal checks and load measurements confirm which connection is heating and why. The repair follows the cause: a replaced breaker of the exact type the panel requires, a repaired or replaced lug or conductor, corrected connections, or, where the panel itself is the problem, a quoted panel upgrade with permits handled as part of the scope.",
          "Expect the cause and the fix to be explained in plain language and quoted in writing before repair work starts. If the panel is unsafe to leave energized, the electrician should say so plainly and explain the make-safe options. Palmetto Electrician connects you with independent local electricians who set their own prices and schedules; verify the electrician's license and insurance details with them directly, and get the scope in writing.",
        ],
      },
      {
        heading: "After the repair: preventing the next one",
        body: [
          "A panel that has overheated once deserves a wider look: the same age, corrosion, and load patterns affect the rest of the connections. Ask the electrician whether the remaining breakers and lugs were checked, whether the panel brand itself is a concern, and whether surge protection and detector coverage are where they should be. Homes that have never had a dedicated electrical inspection — especially older Palmetto homes and any home with a fuse box or a full panel — are good candidates after a scare like this, because the inspection report ranks what to fix now against what can be planned.",
          "Finally, treat your nose as an instrument. A new burning, fishy, or hot-plastic smell near the panel, an outlet, or a switch is never something to schedule for next month. Reduce the load, keep the cover closed, and make the call — that sequence is what keeps a failing connection a repair instead of a fire.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a burning smell from the panel an emergency?",
        a: "Treat it as urgent. With fire or smoke, leave and call 911. Without, reduce heavy loads, switch off the involved breaker from the front only if clearly safe, and call an electrician promptly the same day. Overheating connections worsen under load and do not heal themselves.",
      },
      {
        q: "The smell went away. Can I wait?",
        a: "No — fading usually means the load dropped, not that the fault healed. The connection that overheated under the afternoon air-conditioning load will heat again when that load returns. Call while the symptom is fresh and describe when it appeared and what was running.",
      },
      {
        q: "Should I turn off the main breaker?",
        a: "If the smell is strengthening, you hear sizzling, or the cover is hot, and you can reach the main breaker safely with dry hands on a dry floor, switching it off stops current to the house circuits. Do not wade through water to reach a panel, do not open the cover, and if anything feels unsafe, leave and call 911 or an electrician from outside.",
      },
      {
        q: "Can I open the panel and look for the problem myself?",
        a: "No. Parts inside a panel remain live even with the main breaker off, and the failing connection cannot be assessed safely without test equipment. Keep the cover closed; your description of the smell, sound, heat, and timing is the useful information.",
      },
      {
        q: "Will this mean a whole new panel?",
        a: "Not always. A single failed breaker or connection is a repair. A panel with widespread heat damage, corrosion, or a brand known for breaker problems becomes a panel upgrade conversation, quoted in writing with the load calculation and permit handling explained. The inspection decides, not the smell alone.",
      },
    ],
    services: ["emergency-electrician", "electrical-panel-upgrades"],
    relatedArticles: ["breaker-keeps-tripping", "panel-upgrade-signs"],
    editorialNote:
      "Palmetto Electrician connects homeowners with independent local electricians. The electricians who respond are independent businesses who perform the work, set their own prices, and are responsible for their own licensing, certifications and insurance. If you see fire or smoke, call 911 first.",
    photo: "/photos/breaker-repair.webp",
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
];
