/**
 * Company facts. Every value in this file was taken from the live
 * pristine-fm.co.uk website (November 2026). Do not add claims that are not
 * published there.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pristine-fm.co.uk"
).replace(/\/$/, "");

export const company = {
  name: "Pristine FM",
  legalName: "Pristine FM Limited",
  tagline: "K9 & Security Services",
  companyNumber: "06114073",
  companyJurisdiction: "England & Wales",
  yearsProtecting: 17,
  description:
    "Security dog units, manned guarding and fire safety cover for construction, commercial and vacant property. 17 years protecting sites across the UK.",
} as const;

export const contact = {
  phone: { display: "0800 195 5810", href: "tel:+448001955810" },
  mobile: { display: "07596 247378", href: "tel:+447596247378" },
  whatsapp: {
    display: "+44 7596 247378",
    number: "447596247378",
    defaultMessage:
      "Hello Pristine FM, I would like to enquire about site security cover.",
  },
  email: "control@pristine-fm.co.uk",
} as const;

export function whatsappLink(message: string = contact.whatsapp.defaultMessage) {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const offices = [
  {
    city: "London",
    label: "London office",
    lines: ["Oxford House", "49 Oxford Road, Finsbury Park", "London N4 3EY"],
    street: "Oxford House, 49 Oxford Road, Finsbury Park",
    locality: "London",
    postcode: "N4 3EY",
    headOffice: true,
  },
  {
    city: "Manchester",
    label: "Manchester office",
    lines: ["CORE, Brown Street", "Manchester M2 1DH"],
    street: "CORE, Brown Street",
    locality: "Manchester",
    postcode: "M2 1DH",
    headOffice: false,
  },
  {
    city: "Wetherby",
    label: "Wetherby office",
    lines: ["Craven House, 14-18 York Road", "Wetherby LS22 6SL"],
    street: "Craven House, 14-18 York Road",
    locality: "Wetherby",
    postcode: "LS22 6SL",
    headOffice: false,
  },
] as const;

export const coverageAreas = [
  "North West",
  "North East",
  "Yorkshire",
  "The Midlands",
  "Glasgow",
  "Aberdeen",
  "Edinburgh",
  "Greater London",
  "Bristol",
  "Norwich",
  "Selected areas of the South",
] as const;

export const accreditations = {
  sia: {
    name: "SIA Approved Contractor",
    registerUrl:
      "https://www.services.sia.homeoffice.gov.uk/Pages/acs-roac.aspx?contractor=BOSESESC02#",
    logo: "/brand/sia-acs.png",
  },
  nasdu: {
    name: "NASDU Associate Company Member",
    membership: "C/0921",
    validUntil: "31 May 2027",
    certificateUrl: "/brand/nasdu-certificate.jpg",
    logo: "/brand/nasdu-logo.png",
    handlerAward: "NASDU Level 2 Award for Security Dog Handlers",
  },
  ico: {
    name: "Registered with the Information Commissioner's Office",
    logo: "/brand/ico.png",
  },
} as const;

export const pricing = {
  guard: {
    title: "Security guard",
    subtitle: "Static and manned guarding",
    from: "£17.90",
    range: "£17.90 to £22.30 per officer, per hour",
    features: [
      "SIA-licensed, BS 7858 vetted officer",
      "Days, nights, weekends or 24/7",
      "Access control, patrols and daily reports",
    ],
    href: "/static-site-security/",
    linkLabel: "Static guarding",
  },
  dog: {
    title: "Patrol dog and handler",
    subtitle: "K9 dog handling",
    from: "£18.00",
    range: "£18.00 to £22.40 per dog team, per hour",
    features: [
      "Handler with the NASDU Level 2 Award",
      "Perimeter, compound and lock-up patrols",
      "Purpose-fitted K9 vehicle and warning signs",
    ],
    href: "/patrol-dogs/",
    linkLabel: "Patrol dogs",
  },
  note: "Rates depend on the site itself: its location, the hours and days you need, the level of risk and how long cover runs. Your exact rate is confirmed in a tailored written quote.",
} as const;

/**
 * The live site shows the current UK national threat level in its top bar.
 * This is set by MI5 and changes rarely; update this value if it changes.
 */
export const threatLevel = {
  level: "Severe",
  url: "https://www.mi5.gov.uk/threats-and-advice/terrorism-threat-levels",
} as const;

export const analytics = {
  ga4: "G-ZCKXSN3N1H",
  ads: "AW-18584784562",
  adsConversionLabel: "MK4lCMWwkrwdELKd9Z1F",
} as const;

export const processSteps = [
  {
    title: "Tell us about your site",
    body: "Call or send the form. Tell us the site, the risk and the hours you need covered.",
  },
  {
    title: "Free site risk assessment check",
    body: "We visit the site, check the risks and plan the right mix of guards, dog teams and patrols.",
  },
  {
    title: "Tailored quote in 48 hours",
    body: "A clear written quote for your site, with transparent hourly rates and no hidden fees.",
  },
  {
    title: "Your team goes live",
    body: "Officers and dog teams on site, with one account manager and 24/7 control room support.",
  },
] as const;

export const freeCheck = {
  title: "Free Site Risk Assessment Check",
  body: "We visit your site, check the risks and send you a tailored quote within 48 hours. No cost and no obligation.",
  steps: [
    { title: "We visit", body: "Access points, fencing, lighting and the areas most at risk." },
    { title: "We plan", body: "The right guards or dog teams, and the hours you need." },
    { title: "You get a quote", body: "Tailored to your site, within 48 hours." },
  ],
} as const;

export const welfarePoints = [
  { title: "Proper rest", body: "Planned rest breaks and shift rotations on every deployment so dogs remain alert, healthy and focused." },
  { title: "Suitable welfare", body: "Ventilated, temperature-managed K9 vehicles with secure kennelling, fresh water and first-aid equipment on site." },
  { title: "Handler supervision", body: "Full Guard Dogs Act 1975 compliance: dogs work under continuous handler control and are never left loose on site." },
  { title: "Regular training", body: "Ongoing continuation training, assessment and welfare checks keep every dog-and-handler team fit for duty." },
] as const;

/** Christmas 2026 shutdown cover block, as published on the live site. */
export const christmas = {
  eyebrow: "Christmas 2026",
  title: "Shutting your site for Christmas?",
  body: "We cover just your closed dates. Book a free site risk assessment check now and get a tailored quote within 48 hours, so your cover is agreed before the site shuts.",
  dates: [
    { title: "Large contractors: Fri 18 Dec – Mon 4 Jan", body: "About 17 nights with the site empty" },
    { title: "Smaller contractors: Tue 22 / Wed 23 Dec – Mon 4 Jan", body: "About 12–13 nights" },
    { title: "Bank holidays: 25 Dec, 28 Dec and 1 Jan", body: "Plus Mon 4 Jan in Scotland. Patrols run every night you are closed." },
  ],
  footnote: "Typical closure dates. Tell us yours in the form and we will plan the rota around them.",
  /**
   * The same dates as above, as data for the shutdown calendar. Nights are the
   * evenings a site sits empty: a site closing Fri 18 Dec and reopening
   * Mon 4 Jan is empty for the nights of 18 Dec to 3 Jan (17 nights).
   */
  calendar: {
    from: "2026-12-14",
    to: "2027-01-10",
    reopen: "2027-01-04",
    bankHolidays: ["2026-12-25", "2026-12-28", "2027-01-01"],
    scotlandHoliday: "2027-01-04",
    closures: {
      large: { label: "Large contractors", nights: "17 nights", from: "2026-12-18" },
      small: { label: "Smaller contractors", nights: "12–13 nights", from: "2026-12-23", maybe: "2026-12-22" },
    },
  },
  /** Hide the block automatically after the shutdown period ends. */
  showUntil: "2027-01-05",
} as const;

export const compareRows = [
  {
    criterion: "Handler Qualification",
    ours: { title: "Handlers hold NASDU Level 2 Award", body: "NASDU Associate Company Member (C/0921) with continuation training logs" },
    theirs: { title: "Unverified Canine Pairing", body: "Ad-hoc handler-owned dogs without audited team certification records" },
  },
  {
    criterion: "Vetting & Contractor Status",
    ours: { title: "SIA Approved Contractor & BS 7858 Vetted", body: "Full background screening, SIA licence verification and right-to-work audit" },
    theirs: { title: "Gaps in Screening", body: "Basic badge checks without complete 5-year BS 7858 career vetting" },
  },
  {
    criterion: "Vehicles & Legal Compliance",
    ours: { title: "Guard Dogs Act 1975 & Purpose-Fitted Vans", body: "Ventilated kennel vehicles, full handler control and entrance warning signs" },
    theirs: { title: "Personal Cars & Compliance Risk", body: "Dogs kept in domestic vehicles without proper kennelling or boundary signage" },
  },
  {
    criterion: "Night-Shift Oversight",
    ours: { title: "24/7 UK Control Room & Assignment Instructions", body: "Scheduled welfare calls, time-stamped patrol logs and rapid escalation" },
    theirs: { title: "No Overnight Supervision", body: "Missed patrols or absent guards only discovered after a site break-in" },
  },
] as const;

/** Service options offered in the live site's quote form. */
export const serviceOptions = [
  "K9 security",
  "Patrol dogs",
  "Search dogs",
  "Drug detection dogs",
  "Construction site security",
  "Vacant property security",
  "Commercial property security",
  "Manned guarding",
  "Static / retail guarding",
  "Waking watch",
  "Fire marshals",
  "Not sure yet",
] as const;
