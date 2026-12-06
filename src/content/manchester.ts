import type { Faq, Item } from "./services";
import type { PhotoKey } from "./media";

/**
 * Verified Greater Manchester operational data for /manchester/.
 * Strictly commercial B2B Patrol Dogs (BS 8517-1, Guard Dogs Act 1975),
 * SIA static/manned guarding, waking watch & fire marshals only.
 * Only verified accreditations (SIA ACS BOSESESC02, NASDU C/0921, BS 7858, ICO).
 */

export const manchesterHub = {
  officeName: "Manchester Office",
  addressLines: ["CORE, 30 Brown Street", "Manchester M2 1DH"],
  fullAddress: "CORE, 30 Brown Street, Manchester M2 1DH",
  postcode: "M2 1DH",
  note: "Our central Manchester hub coordinates site risk assessments, client handovers and operational management across Greater Manchester and the wider North West.",
} as const;

export const manchesterBoroughs = [
  "Manchester",
  "Salford",
  "Trafford",
  "Stockport",
  "Bolton",
  "Bury",
  "Oldham",
  "Rochdale",
  "Tameside",
  "Wigan",
  "Warrington",
] as const;

export const manchesterCorridors = [
  { code: "M60", label: "Greater Manchester Orbital", detail: "Site assessments and handovers across the ring road" },
  { code: "M62", label: "Trans-Pennine & Atom Valley", detail: "Heywood, Stakehill, Kingsway and Omega Warrington" },
  { code: "M56", label: "South Manchester & Airport", detail: "Wythenshawe, Airport City and freight compounds" },
  { code: "M61", label: "West & Logistics North", detail: "Bolton, Farnworth and western distribution estates" },
] as const;

export const manchesterPostcodes = [
  "M1–M5",
  "M12",
  "M17",
  "M22–M24",
  "M31–M32",
  "M50",
  "SK6 & SK8",
  "OL10 & OL16",
  "BL5",
  "WA5",
] as const;

export const manchesterZones: {
  name: string;
  postcodes: string;
  summary: string;
  risks: string;
}[] = [
  {
    name: "Trafford Park & New Carrington",
    postcodes: "M17, M31, M32",
    summary:
      "Large distribution sheds, HGV trailer parks, open storage yards and industrial redevelopment plots along Barton Dock Road and Carrington.",
    risks: "Overnight diesel siphoning, trailer curtain-slashing, copper cable theft and trespass onto vacant units.",
  },
  {
    name: "City Centre, Victoria North & Salford Quays",
    postcodes: "M1–M5, M12, M50",
    summary:
      "High-density regeneration builds across Victoria North, Ancoats, Greengate and MediaCity, alongside commercial office estates and retail premises.",
    risks: "Scaffold access after dark, plant and tool theft from active compounds, and out-of-hours commercial access control.",
  },
  {
    name: "Airport City & M56 Freight Corridor",
    postcodes: "M22, M23, M90, SK8",
    summary:
      "Air-freight warehousing, commercial business parks and new-build logistics schemes across Wythenshawe and Cheadle.",
    risks: "Perimeter fence breaches, unlit loading bays and short-notice holiday shutdown cover.",
  },
  {
    name: "Northern M62 — Heywood, Stakehill & Kingsway",
    postcodes: "OL10, M24, OL16",
    summary:
      "Major multi-acre logistics hubs and manufacturing parks spanning Heywood Distribution Park, Stakehill and Kingsway Business Park.",
    risks: "Long unlit boundaries where a single static guard or fixed camera system leaves blind spots.",
  },
  {
    name: "Logistics North & Omega Warrington",
    postcodes: "BL5, WA5",
    summary:
      "Regional 3PL warehouses, enabling-works sites and haulage yards along the M61 and M62 western corridors.",
    risks: "Heavy plant compounds, fuel bowsers and parked overnight commercial fleets.",
  },
  {
    name: "Bredbury & East Greater Manchester",
    postcodes: "SK6, OL & Tameside",
    summary:
      "Industrial estates, vacant mill conversions and commercial yards across Stockport, Bredbury and Tameside.",
    risks: "Void commercial buildings needing logged inspections to deter squatters, metal theft and arson.",
  },
];

export const manchesterServices: {
  title: string;
  rate?: string;
  href: string;
  body: string;
  image: PhotoKey;
}[] = [
  {
    title: "K9 Patrol Dogs (Commercial Sites)",
    rate: "From £18.00 / hr",
    href: "/patrol-dogs/",
    body: "General-purpose patrol dogs worked by SIA-licensed handlers holding the NASDU Level 2 Award. Built for construction sites, yards, warehouses and vacant buildings across Greater Manchester — strictly commercial B2B patrols (not domestic protection dogs).",
    image: "dogUnitDusk",
  },
  {
    title: "Static & Retail Security Guards",
    rate: "From £17.90 / hr",
    href: "/static-site-security/",
    body: "SIA-licensed, BS 7858 vetted officers for gatehouses, commercial receptions, retail premises and active builds across Manchester and Salford.",
    image: "officersStairwell",
  },
  {
    title: "Construction Site Security",
    rate: "From £17.90 / hr",
    href: "/construction-site-security/",
    body: "Out-of-hours K9 patrols, manned gate control and holiday shutdown cover protecting excavators, generators, diesel bowsers and copper cable.",
    image: "handlerMalinoisSite",
  },
  {
    title: "Vacant Property Security",
    rate: "From £17.90 / hr",
    href: "/vacant-property-security/",
    body: "Logged boundary inspections and visible K9 deterrence for empty warehouses, former mills, offices and commercial plots awaiting redevelopment.",
    image: "dogUnitNissan",
  },
  {
    title: "Commercial Property & Estates",
    rate: "From £17.90 / hr",
    href: "/commercial-property-security/",
    body: "Evening, weekend and overnight cover for business parks, retail parks, car dealerships and multi-tenant industrial estates.",
    image: "dogUnitAudi",
  },
  {
    title: "Waking Watch & Fire Marshals",
    href: "/waking-watch/",
    body: "Trained fire-watch patrols and fire marshals for warehouses, commercial refurbishments and buildings with temporary fire system faults.",
    image: "patrolVan",
  },
];

export const manchesterStandards: Item[] = [
  {
    title: "SIA Approved Contractor",
    body: "Independently audited SIA Approved Contractor status covering our governance, vetting and operational procedures.",
  },
  {
    title: "NASDU Associate Member (C/0921)",
    body: "Patrol dog handlers hold the NASDU Level 2 Award for Security Dog Handlers and work in line with BS 8517-1.",
  },
  {
    title: "Guard Dogs Act 1975 Compliant",
    body: "Dogs remain under direct handler control at all times, never roam free on site, with compliant warning signage at entrances.",
  },
  {
    title: "24/7 Control Room Oversight",
    body: "Scheduled welfare check-ins, time-stamped patrol logs and rapid escalation on 0800 195 5810 around the clock.",
  },
];

export const manchesterFaqs: Faq[] = [
  {
    q: "Which parts of Greater Manchester do your K9 and guarding teams cover?",
    a: "We cover all ten Greater Manchester boroughs — Manchester, Salford, Trafford, Stockport, Bolton, Bury, Oldham, Rochdale, Tameside and Wigan — plus Warrington and the wider North West along the M60, M62, M56 and M61 corridors.",
  },
  {
    q: "How quickly can you arrange a site risk assessment in Manchester?",
    a: "With our local hub at CORE, 30 Brown Street (M2 1DH), we arrange free site risk assessment visits promptly across the M60 orbital and surrounding industrial estates, followed by a tailored written quote within 48 hours. For urgent cover tonight, call our 24/7 control room on 0800 195 5810.",
  },
  {
    q: "How much does K9 security or a static guard cost in Manchester?",
    a: "Static security guards start from £17.90 per hour and patrol dog teams (SIA-licensed, NASDU Level 2 handler with a trained patrol dog) start from £18.00 per hour. Exact rates depend on your site’s location, hours, risk profile and duration, confirmed in writing before deployment.",
  },
  {
    q: "Do you supply commercial patrol dogs only, or personal protection dogs?",
    a: "Commercial site security only. We deploy SIA-licensed, NASDU Level 2 handlers with trained general-purpose patrol dogs (BS 8517-1) to protect construction compounds, logistics yards, warehouses, commercial estates and vacant properties. We do not sell family or domestic protection dogs, and we do not offer drug detection or search dog teams.",
  },
  {
    q: "Can a K9 patrol unit work alongside our gatehouse or static guard in Trafford Park or Salford?",
    a: "Yes. On large industrial estates, distribution centres and multi-acre construction sites, clients frequently combine a static officer managing main-gate access and deliveries with a K9 patrol team covering external perimeters, trailer bays and unlit yards overnight.",
  },
  {
    q: "Do you provide short-notice or Christmas shutdown cover for Manchester construction sites?",
    a: "Yes. We cover single nights after a fence breach or alarm failure, weekend closures, full Christmas and Easter shutdowns, and ongoing multi-month contracts — with no forced long-term tie-in.",
  },
];
