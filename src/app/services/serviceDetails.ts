import type { ServicePageContent } from "@/components/service/ServicePage";
import { ALL_AREAS_TEXT, BUSINESS, LICENCE_LABEL } from "@/lib/site";

// Copy for the service pages that share components/service/ServicePage.tsx.
// Prices, job photos and business facts stay as placeholders until Brandon
// confirms them; keep unconfirmed claims out of `lead` and `faqs`, which feed
// search results and structured data.

const AREAS_FAQ = {
  q: "Which areas do you cover?",
  a: `Levere Electric is based in London, Ontario and serves ${ALL_AREAS_TEXT} and surrounding communities. Include your location with your request so we can confirm availability.`,
};

export const ELECTRICAL_REPAIRS: ServicePageContent = {
  path: "/electrical-repairs",
  label: "Electrical repairs",
  heading: "Electrical Repairs & Troubleshooting",
  metaTitle: "Electrical Repairs in London, Ontario",
  metaDescription: `Tripping breakers, dead outlets, flickering lights and faulty switches found and fixed by a licensed electrician in London, ON. ${LICENCE_LABEL}.`,
  serviceType: "Electrical repair",
  lead: "Levere Electric finds and repairs electrical faults in London-area homes: breakers that keep tripping, dead outlets, flickering lights, worn switches and panel problems. We trace the cause first, explain it in plain language, then fix it.",
  overview: {
    title: "Find the cause, then fix it",
    paragraphs: [
      "The part that stopped working is often not the part that failed. A dead outlet in one room can come from a loose connection in another, and a breaker that trips every evening may be doing its job on an overloaded circuit. Swapping parts without testing can hide the problem instead of solving it.",
      "We start with what you noticed and when, test the circuit, and show you what we found before recommending a repair.",
    ],
  },
  lists: [
    {
      title: "Signs you should call",
      items: [
        "A breaker trips again soon after you reset it",
        "Outlets or switches are warm, discoloured or buzzing",
        "Lights flicker or dim when an appliance starts",
        "Some outlets or lights have stopped working",
        "A GFCI outlet will not reset",
        "You hear buzzing or crackling at the panel",
      ],
    },
    {
      title: "Repairs we take on",
      items: [
        "Breaker and circuit troubleshooting",
        "Outlet, switch and GFCI repair or replacement",
        "Loose or damaged connections",
        "Light fixture and dimmer faults",
        "Panel and main breaker problems",
        "Fixing earlier wiring that was not done properly",
      ],
    },
  ],
  benefits: {
    title: "What to expect",
    items: [
      {
        title: "A clear explanation",
        text: "We tell you what failed, why it matters and which repairs can wait, so you can decide with the facts.",
      },
      {
        title: "Repair before replace",
        text: "Not every fault means new wiring or a new panel. If a smaller repair is safe and lasting, that is what we suggest.",
      },
      {
        title: "Licensed work",
        text: `Repairs are done by a licensed electrical contractor (${LICENCE_LABEL}). When a job needs an ESA permit, it is included.`,
      },
    ],
  },
  steps: [
    {
      title: "Tell us what is happening",
      text: `Call ${BUSINESS.phone} or send a request with what you noticed, when it started and a photo if it is safe to take one.`,
    },
    {
      title: "We test the circuit",
      text: "We check the breaker, connections and devices to find the source of the fault.",
    },
    {
      title: "You approve the repair",
      text: "You see what we found and the price before the repair goes ahead.",
    },
    {
      title: "We fix it and test again",
      text: "We confirm the circuit is working as it should before we leave.",
    },
  ],
  pricedJobs: [
    "Service call and diagnosis",
    "Replace an outlet or switch",
    "Replace a GFCI outlet",
    "Replace a breaker",
  ],
  photoPairs: ["Damaged outlet or connection, repaired", "Untidy or unsafe wiring, corrected"],
  toConfirm: [
    "do you take same-day or after-hours calls?",
    "is the diagnosis fee credited toward the repair?",
    "what warranty do you give on repairs?",
    "which repairs do you not take on?",
  ],
  faqs: [
    {
      q: "Why does my breaker keep tripping?",
      a: "The three usual causes are an overloaded circuit, a short circuit and a ground fault. If it trips when several appliances run at once, overload is likely. If it trips straight away with everything unplugged, leave it off and have it checked. Do not swap in a larger breaker, because the breaker size protects the wire.",
    },
    {
      q: "Is a warm or buzzing outlet dangerous?",
      a: "It can be. Heat, buzzing or discolouration often points to a loose connection, which can start a fire. Stop using the outlet, turn off its breaker if you can do so safely, and have it looked at. If you see smoke or flames, leave the house and call 911.",
    },
    {
      q: "Half of my house has lost power. What should I do?",
      a: "Check whether your neighbours are affected and contact your electricity utility first, since the fault may be on the supply side. If the utility finds no problem on its side, the fault may be in your panel or wiring, and we can test it.",
    },
    AREAS_FAQ,
  ],
  related: [
    { label: "Panel and service upgrades", href: "/panel-service-upgrades" },
    { label: "Aluminum wiring repairs", href: "/aluminum-wiring" },
    { label: "All electrical services", href: "/services" },
  ],
  cta: {
    title: "Something not working right?",
    text: "Tell us what you noticed and when it started. If you smell burning or see smoke, leave the house and call 911 first.",
  },
};

export const LIGHTING_INSTALLATION: ServicePageContent = {
  path: "/lighting-installation",
  label: "Lighting & pot lights",
  heading: "Pot Light & Lighting Installation",
  metaTitle: "Pot Light Installation in London, Ontario",
  metaDescription: `Pot lights, pendants, under-cabinet and exterior lighting installed by a licensed electrician in London, ON. Layout planned with you. ${LICENCE_LABEL}.`,
  serviceType: "Lighting installation",
  lead: "Levere Electric installs pot lights, pendants, chandeliers, under-cabinet lighting and exterior fixtures in homes across London, Ontario. We plan the layout and switching with you before any holes are cut, in finished rooms and in renovations.",
  overview: {
    title: "A good layout comes first",
    paragraphs: [
      "Pot lights that are too few, too bright or badly spaced are hard to correct once the ceiling is closed. Before we start, we look at how you use the room, where the joists run, and what should be lit: counters, seating, artwork or the whole space.",
      "Kitchens usually work best with layers, such as pot lights for general light, pendants over the island and under-cabinet lights for the counters, each on its own switch or dimmer.",
    ],
  },
  lists: [
    {
      title: "What we install",
      items: [
        "LED pot lights in new and finished ceilings",
        "Pendants and chandeliers",
        "Under-cabinet and shelf lighting",
        "Bathroom vanity lights and wall sconces",
        "Exterior and soffit lighting",
        "Dimmers, three-way switches and new switch locations",
      ],
    },
    {
      title: "What we plan with you",
      items: [
        "The number and spacing of the lights",
        "Warm or cool colour temperature",
        "Which lights share a switch",
        "Dimmers that work properly with your LED lights",
        "Fixtures rated for insulated ceilings and damp areas",
        "The wiring route, to keep drywall repairs small",
      ],
    },
  ],
  benefits: {
    title: "Lighting that suits the room",
    items: [
      {
        title: "Planned before cutting",
        text: "We agree on the layout with you first, so the lights end up where they are useful and line up neatly.",
      },
      {
        title: "Finished rooms welcome",
        text: "Many pot lights can be added from below without taking the ceiling down. We tell you beforehand if any openings are needed.",
      },
      {
        title: "Ready for smart controls",
        text: "Thinking about scenes, keypads or schedules? We are Lutron RadioRA 3 certified and can plan for it from the start.",
      },
    ],
  },
  steps: [
    {
      title: "Send photos of the room",
      text: "Include rough dimensions, the ceiling height and any fixtures you already have in mind.",
    },
    {
      title: "Agree on the layout",
      text: "We suggest the placement and switching, then send a written quote.",
    },
    {
      title: "Installation",
      text: "We run the wiring, install the lights and controls, and clean up after ourselves.",
    },
    {
      title: "Final check",
      text: "We test every light, switch and dimmer with you.",
    },
  ],
  pricedJobs: [
    "Pot lights, per light",
    "Replace an existing light fixture",
    "Install a pendant or chandelier",
    "Under-cabinet lighting for a kitchen",
  ],
  photoPairs: ["Kitchen lighting", "Living room or basement pot lights"],
  toConfirm: [
    "do you supply the lights, or does the customer?",
    "is there a minimum number of pot lights per job?",
    "do you patch drywall, or does the customer arrange it?",
    "what warranty do you give on lighting work?",
  ],
  faqs: [
    {
      q: "Can you add pot lights to a finished ceiling?",
      a: "Usually, yes. Slim LED pot lights fit through a small hole from below, and the wire can often be run between the joists. The direction of the joists and what is above the ceiling decide whether any extra openings are needed.",
    },
    {
      q: "How many pot lights does a room need?",
      a: "It depends on the room size, ceiling height, light output and what you do there. A common starting point is to space lights at about half the ceiling height, so roughly four feet apart under an eight-foot ceiling, then adjust for counters, seating and joists.",
    },
    {
      q: "Do pot lights need an electrical permit in Ontario?",
      a: "New wiring for pot lights generally needs a notification to the Electrical Safety Authority, often called an ESA permit. When your job needs one, it is included in our work.",
    },
    {
      q: "Why do my LED lights flicker on a dimmer?",
      a: "The most common reason is a dimmer that was not designed for LED lights or does not match the ones installed. Changing to a compatible dimmer often solves it. If lights flicker without a dimmer, have the connections checked.",
    },
    AREAS_FAQ,
  ],
  related: [
    { label: "Lutron smart lighting", href: "/smart-home-lighting" },
    { label: "See our lighting photos", href: "/photo-gallery/lighting" },
    { label: "Electrical repairs", href: "/electrical-repairs" },
  ],
  cta: {
    title: "Planning new lighting?",
    text: "Send a few photos of the room and tell us what you would like to change. We will suggest a layout and give you a written quote.",
  },
};

export const HOT_TUB_POOL_WIRING: ServicePageContent = {
  path: "/hot-tub-pool-wiring",
  label: "Hot tub & pool wiring",
  heading: "Hot Tub & Pool Wiring",
  metaTitle: "Hot Tub & Pool Wiring in London, Ontario",
  metaDescription: `Hot tub hookups, pool pump wiring, GFCI protection and bonding by a licensed electrician in London, ON. ESA permit included. ${LICENCE_LABEL}.`,
  serviceType: "Hot tub and pool electrical installation",
  lead: "Levere Electric wires hot tubs, swim spas and pool equipment in London, Ontario, including the dedicated circuit, GFCI protection, disconnect, bonding, and the ESA permit and inspection. Call before the pad is poured so the electrical work is planned in.",
  overview: {
    title: "Plan the wiring before the pad",
    paragraphs: [
      "Water and electricity need extra protection, so pools and hot tubs have their own rules in the Ontario Electrical Safety Code. Those rules cover where equipment can sit, how it is protected, and how metal parts and the surrounding surface are bonded together.",
      "Some of the bonding may have to go in the ground or in the concrete around the tub or pool. That is much easier before the pad or patio is finished, so talk to us before the concrete is booked.",
    ],
  },
  lists: [
    {
      title: "What we wire",
      items: [
        "240V hot tubs and swim spas",
        "Pool pumps, heaters and control equipment",
        "Pool and landscape lighting",
        "Underground wiring from the house to the equipment",
        "Outdoor outlets around the pool area",
        "Replacement of old or damaged pool wiring",
      ],
    },
    {
      title: "What is included",
      items: [
        "A check that your panel can support the new load",
        "A dedicated circuit sized to the manufacturer's instructions",
        "GFCI protection and an outdoor disconnect",
        "Bonding to meet the Ontario Electrical Safety Code",
        "ESA permit and inspection",
        "Testing before you fill and use it",
      ],
    },
  ],
  benefits: {
    title: "One less thing to coordinate",
    items: [
      {
        title: "Capacity checked first",
        text: "A hot tub is a large load. We confirm your service can handle it before you commit, especially if you also have or want an EV charger.",
      },
      {
        title: "Timed with your installer",
        text: "Tell us your delivery or excavation date and we plan our visits around the pad, trench and backfill.",
      },
      {
        title: "Inspected work",
        text: "The ESA permit and inspection are part of the job, and you keep the paperwork for your home records.",
      },
    ],
  },
  steps: [
    {
      title: "Send the model and location",
      text: "We need the make and model, where it will sit, and a photo of your closed electrical panel.",
    },
    {
      title: "Get a written quote",
      text: "We check the panel capacity and the wiring route, then confirm the scope and price.",
    },
    {
      title: "Wiring and bonding",
      text: "We do the ground work at the right stage, then run the circuit and set the disconnect.",
    },
    {
      title: "Inspection and connection",
      text: "We arrange the ESA inspection, connect the equipment and test it.",
    },
  ],
  pricedJobs: [
    "Hot tub hookup, short run from the panel",
    "Hot tub hookup with trenching",
    "Pool pump and equipment wiring",
    "Pool bonding",
  ],
  photoPairs: ["Hot tub hookup", "Pool equipment wiring"],
  toConfirm: [
    "do you do the trenching, or does the customer arrange it?",
    "do you handle new inground pool bonding from start to finish?",
    "do you supply the disconnect and GFCI breaker in the price?",
    "what warranty do you give on this work?",
  ],
  faqs: [
    {
      q: "Does a hot tub need its own circuit?",
      a: "A 240V hot tub needs its own dedicated circuit with GFCI protection, sized to the manufacturer's instructions. Many models call for 40 to 60 amps. Some smaller plug-in tubs use a standard 120V outlet, but that outlet still has to be suitable and protected.",
    },
    {
      q: "Do I need a permit to wire a hot tub or pool in Ontario?",
      a: "Yes. Electrical work for a pool or hot tub needs a notification to the Electrical Safety Authority, which we include. Your municipality may also require a building permit or fence permit, so check with them separately.",
    },
    {
      q: "Can my 100-amp panel run a hot tub?",
      a: "Sometimes. It depends on your heating, air conditioning, range, dryer and any EV charger. We do a load calculation first and only suggest a service upgrade if the numbers call for one.",
    },
    {
      q: "What is bonding, and why does it matter?",
      a: "Bonding connects metal parts, and in many cases the surface around the water, so they stay at the same electrical level. That reduces the risk of a shock for someone who is wet and touching two surfaces at once.",
    },
    AREAS_FAQ,
  ],
  related: [
    { label: "Panel and service upgrades", href: "/panel-service-upgrades" },
    { label: "See our pool and hot tub photos", href: "/photo-gallery/pool" },
    { label: "EV charger installation", href: "/ev-charger-installation" },
  ],
  cta: {
    title: "Ordering a hot tub or building a pool?",
    text: "Send the model, the location and your install date. We will check your panel and give you a written quote before the concrete goes in.",
  },
};

export const ALUMINUM_WIRING: ServicePageContent = {
  path: "/aluminum-wiring",
  label: "Aluminum wiring",
  heading: "Aluminum Wiring Repair & Pigtailing",
  metaTitle: "Aluminum Wiring Repair in London, Ontario",
  metaDescription: `Aluminum wiring checks, copper pigtailing and device replacement by a licensed electrician in London, ON. Help with insurance requests. ${LICENCE_LABEL}.`,
  serviceType: "Aluminum wiring repair",
  lead: "Levere Electric checks and repairs aluminum wiring in London-area homes, usually by adding copper pigtails at outlets, switches and fixtures. Homes built between the mid-1960s and late 1970s are the most likely to have it, and many do not need a full rewire.",
  overview: {
    title: "The connections are the concern",
    paragraphs: [
      "Aluminum wiring can be safe when it is connected properly to devices approved for it. Problems tend to start at the connections, where aluminum can loosen or oxidize over time and heat up.",
      "The common repair is pigtailing. A short piece of copper wire is joined to the aluminum with a connector approved for both metals, and the copper goes to the outlet or switch. The walls stay closed because the work is done at the existing boxes.",
    ],
  },
  lists: [
    {
      title: "Reasons to have it checked",
      items: [
        "Your home was built between the mid-1960s and late 1970s",
        "Your insurance company has asked about the wiring",
        "You are buying or selling an older home",
        "Cover plates feel warm or look discoloured",
        "Lights flicker or you smell hot plastic",
        "Someone has replaced outlets or switches over the years",
      ],
    },
    {
      title: "What the work can include",
      items: [
        "Checking outlets, switches, fixtures and the panel",
        "Copper pigtails with approved connectors",
        "Outlets and switches approved for aluminum wire",
        "Repair of damaged or overheated connections",
        "New copper circuits where they make sense",
        "ESA permit and inspection when the job needs them",
      ],
    },
  ],
  benefits: {
    title: "A sensible way to deal with it",
    items: [
      {
        title: "Assessed, not assumed",
        text: "Each home is different. We look at the condition of the connections before recommending pigtails, new devices or replacement.",
      },
      {
        title: "Little disruption",
        text: "Pigtailing is done at existing outlet, switch and light boxes, so there is usually no need to open walls.",
      },
      {
        title: "Ask your insurer first",
        text: "Insurers set their own rules. Find out exactly what yours wants in writing and we can quote the work to match.",
      },
    ],
  },
  steps: [
    {
      title: "Tell us about the home",
      text: "Send the year it was built, roughly how many rooms it has and any letter from your insurer.",
    },
    {
      title: "We check the wiring",
      text: "We open a sample of boxes and the panel to see the wiring and its condition.",
    },
    {
      title: "You get a written quote",
      text: "It lists the connections included and any devices that should be replaced.",
    },
    {
      title: "Repair and paperwork",
      text: "We complete the repairs, test the circuits and give you any ESA paperwork that applies.",
    },
  ],
  pricedJobs: [
    "Aluminum wiring check",
    "Copper pigtail, per outlet or switch",
    "Typical three-bedroom home",
  ],
  photoPairs: ["Aluminum connection repaired with a copper pigtail", "Overheated outlet replaced"],
  toConfirm: [
    "which connectors do you use for pigtails?",
    "do you provide a letter or ESA certificate for insurers?",
    "do you also do full copper rewires?",
    "what warranty do you give on this work?",
  ],
  faqs: [
    {
      q: "How do I know if my house has aluminum wiring?",
      a: "Age is the first clue: homes built between the mid-1960s and late 1970s may have it. The cable jacket is sometimes marked \"AL\" or \"ALUMINUM\" where it is visible in an unfinished basement. Do not open outlets or the panel to look; a licensed electrician can confirm it.",
    },
    {
      q: "Is aluminum wiring dangerous?",
      a: "It can be safe when the connections are done properly with approved devices. Poor connections can overheat, so warm cover plates, discolouration, flickering lights or a hot plastic smell should be checked promptly.",
    },
    {
      q: "Do I have to replace all of the aluminum wiring?",
      a: "Not always. Copper pigtails or devices approved for aluminum are accepted repair methods when the wiring is in good condition. Some insurers ask for full replacement, so confirm what yours requires before you decide.",
    },
    {
      q: "Will my insurance company accept pigtailing?",
      a: "Many do, but each insurer sets its own rules. Some ask for an Electrical Safety Authority inspection and a copy of the Certificate of Acceptance. Ask for the requirement in writing and send it to us with your request.",
    },
    AREAS_FAQ,
  ],
  related: [
    { label: "Electrical repairs", href: "/electrical-repairs" },
    { label: "Panel and service upgrades", href: "/panel-service-upgrades" },
    { label: "All electrical services", href: "/services" },
  ],
  cta: {
    title: "Not sure what wiring you have?",
    text: "Tell us when your home was built and what your insurer has asked for. We will explain the options and give you a written quote.",
  },
};
