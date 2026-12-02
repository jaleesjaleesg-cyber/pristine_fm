import type { PhotoKey } from "./media";

export type Item = { title: string; body: string };
export type Faq = { q: string; a: string };

export type ServiceGroup = "dogs" | "sites" | "guarding" | "fire";

export type Service = {
  slug: string;
  group: ServiceGroup;
  navLabel: string;
  /** Short label for cards and lists. */
  shortTitle: string;
  title: string;
  eyebrow: string;
  intro: string;
  /** Card summary (from the live site's service cards). */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  image: PhotoKey;
  /** Secondary image used in the "how we protect it" section. */
  imageAlt?: PhotoKey;
  deployChips?: string[];
  protect: { heading: string; paragraphs: string[] };
  where: string[];
  whereDetailed?: { heading: string; intro?: string; items: Item[] };
  included: Item[];
  why?: { heading: string; items: Item[] };
  steps?: { heading: string; items: Item[] };
  whenClientsCall?: { intro: string; items: Item[] };
  extra?: { heading: string; intro: string; body: string; items: Item[]; cta: string };
  assurance?: { heading: string; paragraphs: string[]; items: Item[] };
  faqs: Faq[];
  related: string[];
  pricing?: "guard" | "dog" | "both";
  pricingBanner?: { title: string; body: string };
  showChristmas?: boolean;
  showCompare?: boolean;
  showDogUpsell?: boolean;
  showControlRoom?: boolean;
  showWelfare?: boolean;
  schemaServiceType: string;
  priceFrom?: number;
};

const dogUpsellFaqAreas: Faq = {
  q: "Which areas do you cover?",
  a: "We work across the North West, North East, Yorkshire, the Midlands, Glasgow, Aberdeen, Edinburgh, Greater London, Bristol, Norwich and selected areas of the South, supported by our offices in London, Manchester and Wetherby.",
};

export const patrolFaqs: Faq[] = [
  {
    q: "How are your patrol teams trained?",
    a: "Every handler holds the NASDU Level 2 Award for Security Dog Handlers and an SIA licence. Deployment is planned around your site’s risks, working areas and reporting procedures, with ongoing training and assessment to keep teams sharp.",
  },
  {
    q: "Can patrol dogs work with static guards?",
    a: "Yes. Patrol dog teams can work alongside your static officers under an agreed site plan. A common arrangement on large sites is a static officer managing the main gatehouse while the K9 unit patrols the perimeter, yards and dark zones.",
  },
  {
    q: "How is a patrol planned?",
    a: "We agree the working area, hours, access arrangements and reporting requirements after assessing your site. Those details are written into site-specific assignment instructions covering patrol routes, check frequencies, hazards and emergency contacts.",
  },
  {
    q: "Are the dogs safe around staff and the public?",
    a: "Dogs work under their handler’s control at all times and are never released to roam free. Deployment follows a site risk assessment, with agreed working areas, boundary warning signage and clear procedures for staff, early deliveries, visitors and the public.",
  },
  {
    q: "Can you provide short-term cover?",
    a: "Yes. We can cover a few nights, a shutdown period or an ongoing contract. Whether you have had a break-in, a fence breach or an alarm failure, call the control room on 0800 195 5810 to arrange short-notice cover.",
  },
  dogUpsellFaqAreas,
];

export const k9Faqs: Faq[] = [
  {
    q: "What is K9 security?",
    a: "K9 security means trained patrol dogs worked by SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers. A visible dog-and-handler team can support intrusion detection and help deter unauthorised access across large, dark or exposed boundaries where cameras or foot patrols alone leave gaps.",
  },
  {
    q: "How do you manage safety around people?",
    a: "Deployment is planned around a site risk assessment, with handler supervision, agreed working areas and procedures for staff, visitors and the public. Every deployment complies with the Guard Dogs Act 1975 — dogs remain under the handler’s direct control at all times, never roam free on site, and clear warning signage is placed at site entrances.",
  },
  {
    q: "When is a dog team the right choice?",
    a: "For large, isolated, poorly lit or high-risk sites, and for out-of-hours cover when nobody else is around. Clients commonly deploy K9 units on construction sites with plant and fuel, vacant commercial buildings at risk of squatters or metal theft, sprawling logistics yards, and commercial estates that are empty overnight.",
  },
  {
    q: "Can dog units work with manned guarding?",
    a: "Yes. Many clients pair a static officer with a K9 patrol unit at night for the strongest cover — for example, a static officer managing the main gatehouse and CCTV while the dog team patrols the perimeter, yards and remote compounds.",
  },
  {
    q: "How are the dogs looked after?",
    a: "We treat our dogs as working professionals: proper rest periods, suitable welfare arrangements, continuous handler supervision and regular training and assessment. Handlers operate with purpose-fitted, ventilated K9 vehicles carrying fresh water, kennelling and first-aid equipment on every shift.",
  },
  {
    q: "Do you need long contracts?",
    a: "No. We offer flexible options, from a few nights of urgent cover to long-term contracts. Whether you need short-notice cover after a break-in, holiday shutdown protection or ongoing night shifts, call our 24/7 control room on 0800 195 5810.",
  },
];

const patrolWhereDetailed: Item[] = [
  { title: "Construction sites", body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins." },
  { title: "Industrial and logistics yards", body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing." },
  { title: "Vacant-property boundaries", body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites." },
  { title: "Commercial estates", body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates." },
  { title: "Sites needing out-of-hours cover", body: "Dedicated evening, night, weekend and bank-holiday dog units taking over as soon as your staff and contractors lock up." },
  { title: "Plant, fuel and cable compounds", body: "Targeted protection for high-value storage compounds, laydown areas, drum stores, transformers and temporary works." },
  { title: "Utility, solar and infrastructure sites", body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries." },
  { title: "Retail parks and car dealerships", body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards." },
];

export const patrolIncluded: Item[] = [
  { title: "Perimeter and gate patrols", body: "Visible checks of fence lines, gates and access points on foot at varied intervals, spotting cut fencing, forced locks or tampered hoarding early." },
  { title: "Compound and yard cover", body: "Patrols around plant, materials and storage areas, including fuel bowsers, generators, copper cable, site offices and welfare cabins." },
  { title: "Overnight and weekend cover", body: "Deployment around the hours your site needs protection, including nights, weekends, bank holidays and full Christmas or Easter shutdowns." },
  { title: "Clear incident handovers", body: "Logged checks and reporting through your agreed escalation process, with time-stamped patrol records and immediate 24/7 control room support." },
  { title: "Lock-up, unlock and gate duties", body: "Securing gates and compounds at close of business, checking all contractors are off site, and handing the site back to your manager at first light." },
  { title: "Marked K9 vehicle and warning signage", body: "High-visibility liveried K9 units stationed on site and compliant Guard Dogs Act warning notices displayed on boundaries and gates." },
];

export const patrolWhenClientsCall: Item[] = [
  { title: "Plant, fuel, cable or tools going missing overnight", body: "Targeted patrols around excavators, generators, fuel bowsers and material bays after contractors leave for the day." },
  { title: "Fences cut or gates forced", body: "Immediate visible presence and boundary checks when Heras fencing, hoarding or padlocks have been tampered with." },
  { title: "Christmas, Easter and other shutdown periods", body: "Continuous or night-time cover while construction sites, factories and depots close down over bank holidays." },
  { title: "An empty building showing signs of trespass", body: "Regular external patrols and boundary checks to stop squatters, metal thieves and vandals establishing access." },
  { title: "A large site where static officers need support at night", body: "A mobile dog-and-handler team patrolling the wider perimeter while your static officer holds the main gatehouse." },
  { title: "Temporary CCTV, alarm or power outages", body: "Physical boots-and-paws cover on the ground while permanent perimeter systems, lighting or fencing are awaiting repair." },
];

export const services: Service[] = [
  // ───────────────────────────── DOG SECURITY ─────────────────────────────
  {
    slug: "patrol-dogs",
    group: "dogs",
    navLabel: "Patrol Dogs",
    shortTitle: "Patrol Dogs",
    title: "Patrol Dogs",
    eyebrow: "Security dog patrols",
    intro:
      "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers. Visible protection for your perimeter, compounds and access points across high-risk, open and out-of-hours sites.",
    summary:
      "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers. Visible protection for your perimeter, compounds and access points.",
    metaTitle: "Security Dog Patrols | Patrol Dogs & Handlers UK",
    metaDescription:
      "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers. Visible protection for your perimeter, compounds and access points.",
    image: "dogUnitDusk",
    imageAlt: "handlerNight",
    deployChips: patrolWhereDetailed.map((i) => i.title),
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "A visible dog-and-handler team helps deter trespass and keeps watch over your site, especially after hours when dark perimeters, fuel stores and plant compounds are most exposed. Our handlers hold the NASDU Level 2 Award for Security Dog Handlers and an SIA licence, and work to a clear site brief.",
        "Before deployment starts, we assess your boundary, access points, blind spots and high-value storage areas to write site-specific assignment instructions. We agree patrol routes, working hours, access arrangements and incident reporting around your site’s risks, with handlers conducting foot patrols at irregular intervals and maintaining scheduled check-ins with our 24/7 control room.",
        "Patrol teams can work on their own or alongside static security officers. Every deployment operates in compliance with the Guard Dogs Act 1975: dogs remain under their handler’s physical and vocal control at all times, never roam free on site, and clear K9 warning signage is displayed at site entrances.",
      ],
    },
    where: patrolWhereDetailed.map((i) => i.title),
    whereDetailed: {
      heading: "Sites & boundaries we patrol",
      intro:
        "Our patrol dog teams, worked by handlers holding the NASDU Level 2 Award for Security Dog Handlers, deploy across high-risk, open and out-of-hours sites where visible deterrence and wide perimeter coverage matter most.",
      items: patrolWhereDetailed,
    },
    included: patrolIncluded,
    why: {
      heading: "Why a patrol dog team",
      items: [
        { title: "A visible deterrent", body: "A handler and dog on patrol make it obvious the site is protected, which puts off opportunist trespass and theft before it starts. Marked K9 vehicles and boundary signage reinforce that presence from outside the fence." },
        { title: "More ground covered", body: "A dog team can check long fence lines, large yards and poorly lit areas that are hard to cover with officers alone, making them ideal for multi-acre sites and open compounds." },
        { title: "Early warning", body: "Dogs can pick up people and movement that may not be seen or heard by foot patrols or fixed cameras in the dark. The handler assesses what the dog finds and reports it immediately." },
        { title: "Cover when you need it", body: "Nights, weekends, bank holidays and shutdown periods, for a few nights or an ongoing contract. Cover can scale up or down as your project moves from groundworks to handover." },
        { title: "Stronger support for static guards", body: "On large or high-risk sites, pairing a patrol dog team with your gatehouse or static officers provides safe back-up when investigating perimeter alerts or challenging intruders at night." },
        { title: "24/7 control room oversight", body: "Handlers log in with our 24/7 control room throughout every shift. If an intrusion occurs, the control room coordinates keyholders, backup and emergency services without delay." },
      ],
    },
    steps: {
      heading: "How a patrol deployment works",
      items: [
        { title: "Site assessment", body: "We walk the boundary and look at access points, lighting, hazards and the areas most at risk, including plant compounds, fuel stores and neighbouring dead ground." },
        { title: "Patrol plan", body: "We agree routes, hours, how often checks are made, access arrangements and who to call if something is found, captured in written assignment instructions for your site." },
        { title: "Deployment", body: "A trained patrol dog and a handler holding the NASDU Level 2 Award for Security Dog Handlers arrive briefed on your site, with welfare arrangements for the dog in place, a kitted K9 vehicle and boundary warning signs displayed." },
        { title: "Logs and reporting", body: "Patrols and incidents are logged and escalated through your agreed procedure, backed by our 24/7 control room and handed over to your site team after the shift." },
      ],
    },
    whenClientsCall: {
      intro:
        "Site managers, landlords and facilities teams usually bring in a K9 patrol unit when a site is too large, dark or exposed for cameras or lone guards alone.",
      items: patrolWhenClientsCall,
    },
    assurance: {
      heading: "Qualified handlers. Cared-for dogs.",
      paragraphs: [
        "Our handlers hold the NASDU Level 2 Award for Security Dog Handlers. All handlers are SIA-licensed, BS 7858 vetted, and deployment follows a site risk assessment and agreed command, control and reporting procedures.",
        "Our dogs get proper rest periods, suitable welfare arrangements, continuous handler supervision and regular training and assessment, supported by purpose-fitted K9 vehicles on every shift.",
      ],
      items: [
        { title: "Guard Dogs Act 1975 compliant", body: "Dogs work under the handler’s direct control at all times, are never left loose on site, and warning signs are displayed at entrances." },
        { title: "SIA-licensed, BS 7858 vetted handlers", body: "Every handler holds a valid SIA licence, passes BS 7858 screening and works to written site assignment instructions." },
        { title: "Purpose-fitted K9 vehicles", body: "Teams deploy with ventilated, secure kennelling, fresh water, first-aid equipment and full site PPE." },
        { title: "24/7 control room check-ins", body: "Scheduled handler safety calls, time-stamped patrol logs and round-the-clock incident escalation." },
      ],
    },
    faqs: patrolFaqs,
    related: ["k9-security", "static-site-security", "construction-site-security"],
    pricing: "both",
    pricingBanner: {
      title: "Patrol dog teams from £18.00 an hour",
      body: "Free site risk assessment check: we visit your site and send a tailored quote within 48 hours. The rate depends on the site.",
    },
    showChristmas: true,
    showCompare: true,
    showWelfare: true,
    schemaServiceType: "Security dog patrols",
    priceFrom: 18,
  },
  {
    slug: "search-dogs",
    group: "dogs",
    navLabel: "Search Dogs",
    shortTitle: "Search Dogs",
    title: "Search Dogs",
    eyebrow: "Building & compound searches",
    intro:
      "Handler-directed search dog teams that carry out methodical sweeps of buildings, warehouses, yards and compounds, locating intruders who may be hiding out of sight of cameras or foot guards.",
    summary:
      "Handler-directed teams that sweep buildings, warehouses, yards and compounds to find concealed trespassers.",
    metaTitle: "Search Dogs | Building & Compound Search Dog Teams UK",
    metaDescription:
      "Search dog teams for controlled sweeps of warehouses, construction sites, yards and vacant buildings. SIA licensed handlers, BS 8517-1 practice and a 24/7 control room.",
    image: "handlerNightBond",
    imageAlt: "handlerStreet",
    protect: {
      heading: "How a controlled search works",
      paragraphs: [
        "Patrol teams focus on visible deterrence and boundary protection. Search dogs are deployed when a facilities manager, logistics director or site agent needs a systematic sweep of a complex internal or external space: blind spots, racking aisles, multi-storey shells or dark plant rooms where a lone foot guard would face high personal risk or could easily miss a hidden trespasser.",
        "During a controlled search, the handler manages the search pattern, wind direction and entry points. The dog remains under strict verbal and physical control in line with the Guard Dogs Act 1975 and BS 8517-1.",
        "When the dog indicates human scent or sound in a hidden space, the handler keeps a safe standoff distance and gives a clear verbal challenge. They then coordinate with our 24/7 control room, site management and, where a crime is in progress, the police.",
      ],
    },
    where: [
      "Distribution centres",
      "Multi-storey voids",
      "Timber and plant yards",
      "Post-alarm industrial sites",
      "Vacant commercial buildings",
    ],
    whereDetailed: {
      heading: "When a search team is called in",
      intro: "Typical commercial scenarios for handler-directed building and compound searches.",
      items: [
        { title: "End-of-shift warehouse and distribution centre lock-downs", body: "Checking high-bay racking, loading bays, trailer parks and mezzanine floors before locking up. This confirms no stowaways or theft suspects remain inside after working hours." },
        { title: "Post-intrusion alarm responses", body: "Sweeping a large construction project, timber yard or factory after a perimeter beam activation or forced door alarm. The dog helps the handler find an intruder hiding behind materials without walking blind into unlit rooms." },
        { title: "Pre-handover or vacant building clearances", body: "Inspecting large void commercial buildings, former hospitals or redevelopment plots before hoarding installation or contractor handover to confirm the site is clear of trespassers." },
      ],
    },
    included: [
      { title: "Handler-directed sweeps", body: "Methodical searches of buildings, warehouses, yards and compounds, with the handler controlling the search pattern, wind direction and entry points." },
      { title: "Restricted-zone deployment", body: "Search teams work in cleared, locked or restricted zones away from general public footfall." },
      { title: "Safe challenge procedure", body: "On an indication the handler keeps a safe standoff distance and gives a clear verbal challenge before escalating." },
      { title: "Control room coordination", body: "Findings are coordinated with our 24/7 control room, your site management and, where a crime is in progress, the police." },
    ],
    why: {
      heading: "Patrol dog or search dog?",
      items: [
        { title: "Patrol dogs", body: "Work with their handler to provide high-visibility perimeter deterrence, boundary walks and asset protection on open sites like construction compounds and industrial estates." },
        { title: "Search dogs", body: "Are directed by their handler to carry out methodical sweeps of complex buildings, warehouses or yards to find concealed intruders hiding out of sight." },
        { title: "Standards", body: "Both patrol and building search work fall under BS 8517-1, the code of practice for the use of general-purpose security dogs." },
      ],
    },
    faqs: [
      {
        q: "What is the difference between a patrol dog and a search dog?",
        a: "A patrol dog works with its handler to provide high-visibility perimeter deterrence, boundary walks and asset protection on open sites like construction compounds and industrial estates. A search dog is directed by its handler to carry out methodical sweeps of complex buildings, warehouses or yards to find concealed intruders hiding out of sight.",
      },
      {
        q: "What breeds are used for patrol and search work?",
        a: "General purpose patrol and building search teams mostly use German Shepherds, Belgian Malinois and Dutch Herders for their stamina, weather resilience and obedience under handler control.",
      },
      {
        q: "Are search dogs used around the public?",
        a: "No. Search teams are deployed in cleared, locked or restricted zones away from general public footfall, with the dog under strict verbal and physical control in line with the Guard Dogs Act 1975 and BS 8517-1.",
      },
      {
        q: "Can a search team respond after an alarm?",
        a: "Yes. Post-intrusion alarm responses are a typical use: sweeping a construction project, timber yard or factory after a perimeter beam activation or forced door alarm. For urgent cover, call our 24/7 control room on 0800 195 5810.",
      },
    ],
    related: ["patrol-dogs", "k9-security", "vacant-property-security"],
    showDogUpsell: false,
    showWelfare: true,
    schemaServiceType: "Security search dog teams",
  },
  {
    slug: "drug-detection-dogs",
    group: "dogs",
    navLabel: "Drug Detection Dogs",
    shortTitle: "Drug Detection Dogs",
    title: "Drug Detection Dogs",
    eyebrow: "Event & venue screening",
    intro:
      "Specialist scent-detection dog teams for event entry screening and premises sweeps. Detection dogs find the specific odour of controlled substances and indicate a find to their handler calmly, without aggression or physical contact.",
    summary:
      "Passive and proactive detection teams for festivals, stadiums, licensed venues, logistics hubs and workplaces.",
    metaTitle: "Drug Detection Dogs for Events, Venues & Workplaces UK",
    metaDescription:
      "Drug detection dog teams for festival and event entry screening, venue sweeps and workplaces. SIA Approved Contractor, NASDU member, BS 8517-2 practice and a 24/7 control room.",
    image: "handlerStreet",
    imageAlt: "handlerNightBond",
    protect: {
      heading: "Two ways detection dogs work",
      paragraphs: [
        "Drug detection dogs perform a very different role from general-purpose patrol and building search teams. Rather than tracking human intruders or guarding boundaries, detection dogs are trained to find the specific odour of controlled substances.",
        "Under BS 8517-2 (Code of practice for the use of detection dogs), commercial deployments use two main working modes: passive detection for people and entry screening, and proactive detection for premises, locker and vehicle sweeps.",
        "Visible entry checks with drug detection dogs, paired with amnesty bins and clear entry signage, deter illegal substances at the gate and show licensing authorities and insurers that strong controls are in place.",
      ],
    },
    where: [
      "Festivals and outdoor events",
      "Stadiums and arenas",
      "Licensed venues",
      "Corporate offices",
      "Logistics hubs",
      "Safety-critical workplaces",
    ],
    whereDetailed: {
      heading: "Passive and proactive detection",
      items: [
        { title: "Passive detection: people and entry screening", body: "The dog works on a lead beside its handler at entry queues, turnstiles, festival gates or staff access points as visitors, contractors or workers walk past. When the dog detects a target scent on a person or in a bag, it gives a trained passive signal such as sitting or staring. SIA licensed door supervisors or site security officers can then invite the person aside for a bag check or refuse entry under venue policy." },
        { title: "Proactive detection: premises, locker and vehicle sweeps", body: "The handler directs the dog to search empty areas before people arrive or during planned safety audits. Typical areas include backstage dressing rooms, hospitality tents, staff locker rooms, washrooms, construction welfare cabins and delivery vehicles." },
      ],
    },
    included: [
      { title: "Signs and amnesty bins", body: "Signs along the approach tell people that dogs are in use and searches are a condition of entry. Locked amnesty bins before the dog lane let people get rid of items before they reach it." },
      { title: "Screening", body: "The handler walks the dog along the queue and watches its behaviour, the wind direction and how busy the lane is. The handler decides whether the dog has given a clear indication." },
      { title: "Handover", body: "The handler signals a member of the search team. They explain to the person, quietly and politely, that the dog has indicated, and ask them to step into the search area." },
      { title: "Search", body: "SIA licensed staff search the person’s bag and outer clothing, with their consent, following the event’s search policy. The handler and dog carry on screening the queue." },
      { title: "Outcome", body: "If nothing is found, the person goes in. If something is found, or the person refuses, the event’s drugs and refusal procedure applies." },
    ],
    why: {
      heading: "What a dog’s indication actually means",
      items: [
        { title: "A scent, not proof", body: "An indication means the dog has picked up a scent it was trained on. It does not prove the person is carrying drugs. Scent can stay on clothes or bags after contact with drugs, or with someone who has used them." },
        { title: "Courtesy first", body: "That is why a search follows and why staff should treat people who have been indicated with courtesy, not as suspects." },
        { title: "Measure the gate", body: "Your search records should show how many indications led to a find, because this tells you how well the gate is working." },
      ],
    },
    steps: {
      heading: "Planning checklist for event entry searches",
      items: [
        { title: "Conditions of entry published", body: "Dogs, searches and refusal of entry are stated on tickets, the website and signs before the lanes." },
        { title: "Amnesty bins before the dog lane", body: "Locked and supervised." },
        { title: "Private search area", body: "Covered, well lit, next to the gate, staffed by male and female SIA licensed staff, and clear of emergency routes agreed with your fire marshals." },
        { title: "Written drugs procedure", body: "Recording, sealed bags, drugs safe and police handover agreed with the police and the Safety Advisory Group." },
        { title: "Licences checked", body: "The right SIA licence for each role, checked against the SIA register." },
        { title: "Supplier checked", body: "SIA Approved Contractor, handler qualifications, dog handling insurance and staff vetting." },
        { title: "Welfare planned", body: "Enough teams for regular rest, plus shaded parking and water near each gate." },
        { title: "Records kept", body: "Indications, searches, finds and refusals, so you can review the gate afterwards." },
      ],
    },
    faqs: [
      {
        q: "Are drug dogs allowed at festivals?",
        a: "Yes. Organisers can use passive drug detection dog teams at entrances as part of their conditions of entry. Searches that follow an indication need the person’s consent. If the person refuses, they can be refused entry.",
      },
      {
        q: "What happens if a drug dog indicates on someone?",
        a: "The handler signals the search team. A member of staff explains what has happened and asks the person to agree to a search of their bag and outer clothing in a private area. An indication is not proof, so the person is treated politely. If nothing is found, they go in.",
      },
      {
        q: "Can someone refuse to be searched?",
        a: "Yes. Private security staff have no power to force a search. If searching is a condition of entry, the person can be refused admission instead.",
      },
      {
        q: "Do event searches need SIA licensed staff?",
        a: "Yes, in most cases. The SIA’s events guidance treats searching people and property to stop drugs or other items coming in as licensable. At licensed premises this usually means a door supervisor licence. Staff who only check tickets or passes do not need a licence for that task.",
      },
      {
        q: "How many detection dogs does an event need?",
        a: "It depends on the number of public and staff gates, how many people arrive at the peak and how long the gates are open. Dogs need regular rest, so busy gates need more than one team working on a rota.",
      },
      {
        q: "Can one dog do patrol and detection?",
        a: "In UK commercial security, general purpose patrol work (BS 8517-1) and specialist drug detection (BS 8517-2) are kept separate. A patrol dog is trained to deter and locate human intruders away from the public. A drug detection dog works calmly around queues and busy venues, focused only on target odours.",
      },
    ],
    related: ["k9-security", "patrol-dogs", "fire-marshals"],
    showWelfare: true,
    schemaServiceType: "Drug detection dog teams",
  },

  // ───────────────────────────── SITES WE PROTECT ─────────────────────────────
  {
    slug: "construction-site-security",
    group: "sites",
    navLabel: "Construction Sites",
    shortTitle: "Construction Sites",
    title: "Construction Site Security",
    eyebrow: "Sites we protect",
    intro:
      "Plant, fuel, cable and materials go missing when a site goes quiet. We keep it covered day and night.",
    summary:
      "Plant, fuel, cable and materials go missing when a site goes quiet. We keep it covered day and night.",
    metaTitle: "Construction Site Security | K9 Dog Units & Guarding UK",
    metaDescription:
      "Construction site security with K9 dog units, manned guarding and out-of-hours patrols. Protect plant, materials and fuel across the UK.",
    image: "dogUnitDusk",
    imageAlt: "kennelsSite",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "Construction sites face theft, vandalism, arson and trespass, plus the health and safety risk of people getting onto a live site. Every incident costs time and money.",
        "We combine dog units, static officers and gate control so your site is protected at the times it is most exposed, from the first fence to handover.",
      ],
    },
    where: [
      "Housing developments",
      "Commercial builds",
      "Infrastructure projects",
      "Demolition and enabling works",
      "Site compounds and welfare units",
    ],
    included: [
      { title: "K9 patrols", body: "Dog units patrolling fence lines, compounds and plant overnight and at weekends." },
      { title: "Manned site guarding", body: "Visible officers protecting active and inactive sites." },
      { title: "Access control and gate management", body: "Signing in workers and deliveries and keeping the gate secure." },
      { title: "Plant, fuel and material protection", body: "Targeted cover for the equipment and stock thieves go after." },
    ],
    faqs: [
      { q: "Do you cover live and inactive sites?", a: "Yes. We protect both, including out-of-hours, weekend and shutdown periods." },
      { q: "Can cover increase as the project grows?", a: "Yes. Cover can scale up or down as site activity and risk change." },
      { q: "Do your officers understand site safety?", a: "Yes. Our officers are trained to work safely within construction environments." },
    ],
    related: ["k9-security", "static-site-security", "vacant-property-security"],
    pricing: "both",
    showChristmas: true,
    showDogUpsell: true,
    schemaServiceType: "Construction site security",
    priceFrom: 17.9,
  },
  {
    slug: "vacant-property-security",
    group: "sites",
    navLabel: "Vacant Property",
    shortTitle: "Vacant Property",
    title: "Vacant Property Security",
    eyebrow: "Sites we protect",
    intro: "An empty building is a target. Regular, visible checks keep squatters, thieves and vandals away.",
    summary: "An empty building is a target. Regular, visible checks keep squatters, thieves and vandals away.",
    metaTitle: "Vacant Property Security | K9 Patrols & Inspections UK",
    metaDescription:
      "Vacant property security: K9 patrols, inspections and guarding to stop squatters, vandalism and theft from empty buildings across the UK.",
    image: "dogUnitNissan",
    imageAlt: "handlerStreet",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "Empty offices, pubs, shops and industrial units attract squatters, metal thieves and vandals. Insurers also expect regular inspections while a building sits empty.",
        "We protect vacant property with dog patrols, static guarding and logged inspections, so you know the building is secure and you have the records to prove it.",
      ],
    },
    where: [
      "Empty offices and retail units",
      "Closed pubs and hotels",
      "Industrial units",
      "Development sites awaiting works",
      "Properties between tenants",
    ],
    included: [
      { title: "K9 patrols", body: "Dog teams patrolling the boundary, doors and yards, with logged checks for signs of entry." },
      { title: "Vacant property inspections", body: "Scheduled checks of doors, screens, boundaries and services, with clear reports." },
      { title: "Static guarding", body: "An officer on site for high-risk buildings or short periods of heightened risk." },
      { title: "Squatter and trespass prevention", body: "Visible presence and quick action to stop occupation before it starts." },
    ],
    faqs: [
      { q: "Will you provide inspection reports?", a: "Yes. Every patrol and inspection is logged and reported, which helps with insurance requirements." },
      { q: "Can a dog team patrol an empty building?", a: "Yes. A patrol dog team checks the boundary, doors, shutters and yards at varied times, so any sign of entry is found and reported quickly." },
      { q: "Is short-term cover available?", a: "Yes. We can cover a few nights or protect a building for as long as it stays empty." },
    ],
    related: ["k9-security", "static-site-security", "commercial-property-security"],
    pricing: "both",
    showDogUpsell: true,
    schemaServiceType: "Vacant property security",
    priceFrom: 17.9,
  },
  {
    slug: "commercial-property-security",
    group: "sites",
    navLabel: "Commercial Property",
    shortTitle: "Commercial Property",
    title: "Commercial Property Security",
    eyebrow: "Sites we protect",
    intro:
      "Business parks, offices and retail parks need security that protects the estate without getting in the way of the people who use it.",
    summary:
      "Business parks, offices and retail parks need security that protects the estate without getting in the way of the people who use it.",
    metaTitle: "Commercial Property Security | Offices, Business & Retail Parks",
    metaDescription:
      "Commercial property security for offices, business parks, retail parks and industrial estates: K9 patrols, manned guarding and out-of-hours cover.",
    image: "dogUnitAudi",
    imageAlt: "patrolVanGate",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "Commercial estates face theft, antisocial behaviour, vehicle crime and break-ins, mostly after hours. A visible, well-managed presence stops most of it before it starts.",
        "We protect commercial property with K9 patrols, static officers and reception or gatehouse cover, tailored to how your site operates.",
      ],
    },
    where: ["Business parks and offices", "Retail parks", "Industrial estates", "Car dealerships", "Mixed-use developments"],
    included: [
      { title: "K9 out-of-hours patrols", body: "Dog units covering car parks, service yards and perimeters at night." },
      { title: "Manned guarding", body: "Professional officers on site providing access control and monitoring." },
      { title: "Car park and estate patrols", body: "Visible patrols that deter vehicle crime and antisocial behaviour." },
      { title: "Key holding and alarm response", body: "Holding your keys and attending alarm activations, with clear reports." },
    ],
    faqs: [
      { q: "Can you cover multiple sites?", a: "Yes. We manage single sites and multi-location estates with the same standards across every site." },
      { q: "Will officers deal with visitors and staff?", a: "Yes. Our officers are trained to be firm, polite and professional with everyone on site." },
      { q: "Do you provide 24/7 support?", a: "Yes. Our control room and support services operate around the clock." },
    ],
    related: ["k9-security", "manned-guarding", "static-site-security"],
    pricing: "both",
    showDogUpsell: true,
    schemaServiceType: "Commercial property security",
    priceFrom: 17.9,
  },

  // ───────────────────────────── GUARDING ─────────────────────────────
  {
    slug: "static-site-security",
    group: "guarding",
    navLabel: "Static & Retail Guarding",
    shortTitle: "Static Guarding",
    title: "Static Security Guards",
    eyebrow: "Static & retail guarding",
    intro:
      "Hire an SIA-licensed security guard from £17.90 per hour. A dedicated officer on your site for the hours you need, day or night, with a free site risk assessment check before you commit.",
    summary:
      "Hire an SIA-licensed security guard from £17.90 per hour. A dedicated officer on your site for the hours you need, day or night.",
    metaTitle: "Static Security Guards from £17.90/hr | Retail Guarding UK",
    metaDescription:
      "Hire a static security guard from £17.90 per hour. SIA-licensed, vetted officers for construction sites, warehouses, offices, shops and empty buildings. Free site risk assessment check and a tailored quote within 48 hours.",
    image: "patrolVanGate",
    imageAlt: "handlerNight",
    deployChips: [
      "Construction and site compounds",
      "Warehouses and yards",
      "Offices and receptions",
      "Shops and shopping centres",
      "Retail parks",
      "Vacant and high-risk buildings",
      "Temporary works",
    ],
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "A static security guard is an officer stationed on your site for an agreed shift. They control who comes in, watch the areas most at risk and deal with problems as they happen, so theft, trespass and damage are stopped before they cost you money.",
        "Before cover starts we visit the site free of charge, check the risks and write assignment instructions for your officer: access rules, patrol points, who to call and when. You get a tailored quote within 48 hours, and the officer arrives already briefed.",
        "Every officer holds the SIA licence their role needs, is BS 7858 vetted and checks in with our 24/7 control room throughout the shift. Cover can be a single night, a weekend, a shutdown period or a long-term contract, and can be paired with a K9 patrol unit on large or high-risk sites.",
      ],
    },
    where: [
      "Construction and site compounds",
      "Warehouses and yards",
      "Offices and receptions",
      "Shops and shopping centres",
      "Retail parks",
      "Vacant and high-risk buildings",
      "Temporary works",
    ],
    whereDetailed: {
      heading: "Sites our guards protect",
      intro: "Static officers are the backbone of site security. These are the sites where clients most often hire a guard from us.",
      items: [
        { title: "Construction sites", body: "Gate control, sign-in and night cover for live and shut-down sites, protecting plant, fuel, tools and materials." },
        { title: "Warehouses and logistics yards", body: "Gatehouse and barrier control, vehicle checks and patrols of loading bays, trailers and perimeter fencing." },
        { title: "Offices and receptions", body: "Front-of-house officers managing visitors, contractors and out-of-hours access to your building." },
        { title: "Shops and shopping centres", body: "A visible, professional presence that supports staff, reassures customers and helps deter theft." },
        { title: "Empty and vacant buildings", body: "An officer on site to stop squatters, metal theft and vandalism while a building is between uses." },
        { title: "Car parks and dealerships", body: "Night cover for forecourts, vehicle compounds and car parks where vehicle crime is a risk." },
        { title: "Industrial and manufacturing sites", body: "Access control and patrols for factories and depots, including shutdown and holiday cover." },
        { title: "Sites after a break-in", body: "Short-notice guarding while doors, fencing, CCTV or alarms are repaired after an incident." },
      ],
    },
    included: [
      { title: "A dedicated on-site officer", body: "An SIA-licensed guard stationed on your site for the hours you choose: days, nights, weekends or 24/7." },
      { title: "Access and gate control", body: "Signing workers, contractors, visitors and deliveries in and out, and keeping gates and barriers secure." },
      { title: "Regular patrols", body: "Logged internal and external patrols of fences, doors, yards, plant and stores at varied times." },
      { title: "Lock-up and unlock", body: "Opening up for your team in the morning, then checking the site is clear and locked at close of business." },
      { title: "Incident response", body: "Calm handling of trespass, theft and alarms, with escalation to you, keyholders or the police as agreed." },
      { title: "Daily reports", body: "Time-stamped logs of patrols, visitors and incidents, so you always know what happened on shift." },
    ],
    why: {
      heading: "Why hire a static guard",
      items: [
        { title: "Someone always on site", body: "A guard on site is the strongest visible deterrent there is. Thieves and trespassers move on when they see the site is staffed." },
        { title: "You control who gets in", body: "Every person and vehicle is checked in and out, so only the right people are on site and you have a record of who was there." },
        { title: "Clear hourly pricing", body: "Guards from £17.90 per hour. The exact rate depends on your site, hours and risk, and is confirmed in a written quote within 48 hours." },
        { title: "Written instructions for your site", body: "Your officer works to assignment instructions written after our free site risk assessment check, not a generic script." },
        { title: "24/7 control room back-up", body: "Officers check in with our control room throughout the shift. If something happens, help is coordinated straight away." },
        { title: "Add a dog team when you need it", body: "On large or high-risk sites a K9 patrol unit can work the perimeter while your static officer holds the gate." },
      ],
    },
    steps: {
      heading: "How to hire a guard",
      items: [
        { title: "Tell us about your site", body: "Call 0800 195 5810 or send the form: where the site is, what needs protecting and the hours you need covered." },
        { title: "Free site risk assessment check", body: "We visit the site, look at access points, lighting and the areas most at risk, and agree what the officer needs to do." },
        { title: "Tailored quote in 48 hours", body: "A clear written quote with the hourly rate for your site, the hours covered and the officer’s duties. No obligation." },
        { title: "Your guard starts", body: "A briefed, SIA-licensed officer arrives on site, backed by one account manager and our 24/7 control room." },
      ],
    },
    whenClientsCall: {
      intro: "Site managers, landlords and store managers usually hire a static guard when they need a person on site, not just cameras or alarms.",
      items: [
        { title: "Thefts or break-ins on site", body: "An officer on site straight away, while repairs are made and longer-term cover is planned." },
        { title: "Lots of people and deliveries coming and going", body: "Gate and sign-in control so you know who is on site and why." },
        { title: "A site that is empty at night or at weekends", body: "Night and weekend officers who take over as soon as your team locks up." },
        { title: "CCTV, alarm or fencing out of action", body: "A guard on the ground until your systems are back up and working." },
        { title: "A building standing empty", body: "Continuous cover to stop squatters, metal theft and vandalism while the building is between uses." },
        { title: "Shoplifting or difficult customers", body: "A visible officer on the shop floor supporting your staff and following your store procedures." },
      ],
    },
    extra: {
      heading: "Retail Guarding",
      intro: "A professional security presence that supports your staff, reassures shoppers and helps deter theft.",
      body: "Our SIA-licensed retail officers work to your store’s procedures, layout and opening hours. Cover can include shop-floor patrols, entrance monitoring and support at opening and closing, with incidents recorded and escalated through your agreed process.",
      items: [
        { title: "Visible shop-floor patrols", body: "A calm, approachable presence across shops, shopping centres and retail parks." },
        { title: "Staff and customer support", body: "Professional help with disruptive behaviour and incidents, following your store’s procedures." },
        { title: "Entrances, opening and closing", body: "Checks and cover agreed around your trading hours, deliveries and access points." },
        { title: "Clear incident reporting", body: "Written records and handovers so your management team knows what happened." },
      ],
      cta: "Discuss retail guarding",
    },
    faqs: [
      { q: "How much does a security guard cost?", a: "Our static security guards start from £17.90 per hour. The exact rate depends on the site itself, including its location, the hours and days covered, the level of risk and how long you need cover. Book a free site risk assessment check and we will send a tailored quote within 48 hours." },
      { q: "What is a free site risk assessment check?", a: "We visit your site at no cost, look at access points, lighting, fencing and the areas most at risk, and agree what your officer needs to do. You then get a tailored written quote within 48 hours, with no obligation." },
      { q: "What is static security?", a: "Static security means trained officers stationed on your site to provide continuous protection, access control and monitoring for an agreed shift." },
      { q: "Can I hire a guard for a short time?", a: "Yes. We cover single nights, weekends, holiday shutdowns and long-term contracts. For urgent cover tonight, call our 24/7 control room on 0800 195 5810." },
      { q: "Can a static guard work with a dog team?", a: "Yes. On large or high-risk sites a static officer can hold the gatehouse while a K9 patrol unit covers the wider perimeter, under one account manager and control room." },
      { q: "Which areas do you cover?", a: "We work across the North West, North East, Yorkshire, the Midlands, Glasgow, Aberdeen, Edinburgh, Greater London, Bristol, Norwich and selected areas of the South." },
    ],
    related: ["manned-guarding", "k9-security", "construction-site-security"],
    pricing: "both",
    pricingBanner: {
      title: "Security guards from £17.90 an hour",
      body: "Free site risk assessment check: we visit your site and send a tailored quote within 48 hours. The rate depends on the site.",
    },
    showDogUpsell: true,
    schemaServiceType: "Static and retail security guarding",
    priceFrom: 17.9,
  },
  {
    slug: "manned-guarding",
    group: "guarding",
    navLabel: "Manned Guarding",
    shortTitle: "Manned Guarding",
    title: "Manned Guarding",
    eyebrow: "Guarding",
    intro: "Officers who turn up, know your site and represent your business properly. Every shift.",
    summary: "Officers who turn up, know your site and represent your business properly. Every shift.",
    metaTitle: "Manned Guarding | SIA Licensed Security Officers UK",
    metaDescription:
      "Manned guarding from an SIA Approved Contractor: vetted, licensed security officers for logistics sites, gatehouses, offices and industrial premises.",
    image: "patrolVan",
    imageAlt: "handlerNight",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "Reliability is the number one complaint about security companies. Our officers are vetted, SIA-licensed, properly trained and supervised, so the person on your gate does the job you are paying for.",
        "Manned guarding can run on its own or alongside our K9 units for stronger night-time cover.",
      ],
    },
    where: ["Logistics and distribution centres", "Industrial premises", "Corporate offices", "Retail and shopping centres", "Construction sites"],
    included: [
      { title: "Gatehouse and barrier control", body: "Checking vehicles, drivers and visitors in and out of your site." },
      { title: "Access control", body: "Managing who enters, keeping records and following your site procedures." },
      { title: "Patrols and monitoring", body: "Regular internal and external patrols with logged checks." },
      { title: "Incident response and reporting", body: "Calm handling of incidents and clear written reports." },
    ],
    faqs: [
      { q: "Are your officers SIA-licensed?", a: "Yes. All officers are vetted and hold the SIA licence their role requires." },
      { q: "Can guarding be tailored to our site?", a: "Yes. Assignment instructions are written around your site, risks and procedures." },
      { q: "What if an officer cannot make a shift?", a: "Shifts are planned and supervised, with cover arranged so your site is never left empty." },
    ],
    related: ["static-site-security", "k9-security", "commercial-property-security"],
    pricing: "guard",
    pricingBanner: {
      title: "Security guards from £17.90 an hour",
      body: "Free site risk assessment check: we visit your site and send a tailored quote within 48 hours. The rate depends on the site.",
    },
    showDogUpsell: true,
    schemaServiceType: "Manned guarding",
    priceFrom: 17.9,
  },

  // ───────────────────────────── FIRE SAFETY ─────────────────────────────
  {
    slug: "waking-watch",
    group: "fire",
    navLabel: "Waking Watch",
    shortTitle: "Waking Watch",
    title: "Waking Watch for Warehouses",
    eyebrow: "Fire safety",
    intro:
      "When a fire system is down or works add risk, trained officers patrol the building so a fire is spotted and reported fast.",
    summary:
      "When a fire system is down or works add risk, trained officers patrol the building so a fire is spotted and reported fast.",
    metaTitle: "Waking Watch for Warehouses | Fire Watch Patrols UK",
    metaDescription:
      "Waking watch and fire watch patrols for warehouses and industrial buildings when fire alarms or sprinklers are down or works create extra fire risk.",
    image: "patrolVan",
    imageAlt: "kennelsSite",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "A waking watch is a continuous fire patrol by trained staff. Warehouses often need one when fire alarms or sprinklers are out of action, during hot works or refurbishment, or when a fire risk assessment or insurer calls for it.",
        "Our officers patrol aisles, racking, plant rooms and perimeters, keep logs of every check, raise the alarm and help evacuate if a fire is found.",
      ],
    },
    where: [
      "Warehouses and distribution centres",
      "Industrial and manufacturing units",
      "Buildings under refurbishment",
      "Sites with hot works",
      "Buildings with fire system faults",
    ],
    included: [
      { title: "Continuous fire patrols", body: "Regular patrols of every area on an agreed route and timetable." },
      { title: "Alarm and evacuation support", body: "Raising the alarm, calling the fire service and helping people out." },
      { title: "Logged checks", body: "Time-stamped patrol records for your fire risk assessment and insurer." },
      { title: "Combined security cover", body: "The same officers keep the building secure while they patrol." },
    ],
    faqs: [
      { q: "When does a warehouse need a waking watch?", a: "Typically when a fire alarm or sprinkler system is out of action, during works that raise fire risk, or when your fire risk assessment or insurer requires it." },
      { q: "How fast can a waking watch start?", a: "Call the control room on 0800 195 5810. We can often put officers in place at short notice in our coverage areas." },
      { q: "Will we get patrol records?", a: "Yes. Every patrol is logged so you have a clear record for your responsible person and insurer." },
    ],
    related: ["fire-marshals", "manned-guarding", "static-site-security"],
    showControlRoom: true,
    schemaServiceType: "Waking watch fire patrols",
  },
  {
    slug: "fire-marshals",
    group: "fire",
    navLabel: "Fire Marshals",
    shortTitle: "Fire Marshals",
    title: "Fire Marshals",
    eyebrow: "Fire safety",
    intro:
      "Trained fire marshals keep escape routes clear, equipment checked and people moving the right way if the alarm sounds.",
    summary:
      "Trained fire marshals keep escape routes clear, equipment checked and people moving the right way if the alarm sounds.",
    metaTitle: "Fire Marshals | Trained Fire Marshal Cover for Sites & Buildings",
    metaDescription:
      "Trained fire marshals for sites and buildings: fire checks, safe escape routes, evacuation and incident logs.",
    image: "patrolVanGate",
    imageAlt: "kennels",
    protect: {
      heading: "How we protect it",
      paragraphs: [
        "Fire marshals reduce fire risk day to day and take charge when something goes wrong. They check exits, equipment and housekeeping, and lead people to safety during an evacuation.",
        "We supply fire marshals for commercial buildings, construction sites and warehouses, on their own or as part of a wider security team.",
      ],
    },
    where: ["Commercial and office buildings", "Construction sites", "Warehouses", "Buildings during works"],
    included: [
      { title: "Fire safety checks", body: "Checking escape routes, fire doors, extinguishers and call points." },
      { title: "Evacuation management", body: "Clearing areas, guiding people out and accounting for them at assembly points." },
      { title: "Hazard spotting", body: "Reporting blocked exits, poor storage and other fire risks." },
      { title: "Logs and handover", body: "Written records of checks and incidents for the responsible person." },
    ],
    faqs: [
      { q: "Can fire marshals work alongside security officers?", a: "Yes. Fire marshals can be part of a combined team with guarding and K9 units." },
      { q: "Can you supply fire marshals at short notice?", a: "Often, yes. Call the control room on 0800 195 5810 and we will tell you what we can cover and when." },
      { q: "Will you keep records?", a: "Yes. Checks and incidents are logged and handed over to your responsible person." },
    ],
    related: ["waking-watch", "manned-guarding", "construction-site-security"],
    showControlRoom: true,
    schemaServiceType: "Fire marshal services",
  },
];

export function getService(slug: string): Service {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

/** The K9 hub page is a bespoke page but appears in navigation and related links. */
export const k9Hub = {
  slug: "k9-security",
  shortTitle: "K9 Security",
  title: "All K9 Services",
  summary:
    "Trained patrol dogs with SIA licensed handlers who hold the NASDU Level 2 Award for Security Dog Handlers, tailored to the risks and hours of your site.",
  image: "handlerMalinoisSite" as PhotoKey,
};

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; links: NavLink[] };

export const navigation: NavGroup[] = [
  {
    label: "Dog Security",
    href: "/k9-security/",
    links: [
      { label: "All K9 Services", href: "/k9-security/", description: "How our dog teams protect your site" },
      { label: "Patrol Dogs", href: "/patrol-dogs/", description: "Perimeter, compound and lock-up patrols" },
      { label: "Search Dogs", href: "/search-dogs/", description: "Controlled building and compound sweeps" },
      { label: "Drug Detection Dogs", href: "/drug-detection-dogs/", description: "Event entry screening and venue sweeps" },
    ],
  },
  {
    label: "Sites We Protect",
    links: [
      { label: "Construction Sites", href: "/construction-site-security/", description: "Plant, fuel, cable and materials" },
      { label: "Vacant Property", href: "/vacant-property-security/", description: "Squatters, metal theft and vandalism" },
      { label: "Commercial Property", href: "/commercial-property-security/", description: "Offices, business and retail parks" },
    ],
  },
  {
    label: "Guarding",
    links: [
      { label: "Static & Retail Guarding", href: "/static-site-security/", description: "SIA guards from £17.90 an hour" },
      { label: "Manned Guarding", href: "/manned-guarding/", description: "Gatehouse, access control and patrols" },
    ],
  },
  {
    label: "Fire Safety",
    links: [
      { label: "Waking Watch", href: "/waking-watch/", description: "Continuous fire patrols" },
      { label: "Fire Marshals", href: "/fire-marshals/", description: "Escape routes and evacuation" },
    ],
  },
];

export const primaryLinks: NavLink[] = [
  { label: "Blog & News", href: "/blogs/" },
  { label: "About", href: "/about-us/" },
  { label: "Contact", href: "/contact-us/" },
];

export function relatedCards(slugs: string[]) {
  return slugs.map((slug) => {
    if (slug === k9Hub.slug) {
      return { href: `/${slug}/`, title: k9Hub.shortTitle, summary: k9Hub.summary, image: k9Hub.image };
    }
    const s = getService(slug);
    return { href: `/${s.slug}/`, title: s.shortTitle, summary: s.summary, image: s.image };
  });
}
