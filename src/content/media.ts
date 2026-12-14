/**
 * Original Pristine FM photography and video. Source files are the client's
 * own WhatsApp exports in assets/originals/ (not served). Number plates and the handler's ID
 * badge have been blurred, matching the treatment on the live website.
 */

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position that keeps the subject in frame when cropped. */
  focus?: string;
};

export const photos = {
  handlerMalinoisSite: {
    src: "/images/handler-malinois-site.jpg",
    width: 1116,
    height: 1409,
    alt: "Pristine FM dog handler in a black Dog Handler jacket standing with a Belgian Malinois in a K9 harness on a gravel compound outside an electricity substation",
    focus: "55% 40%",
  },
  handlerNight: {
    src: "/images/handler-k9-night.jpg",
    width: 1086,
    height: 1448,
    alt: "SIA licensed K9 handler in a reflective security vest standing with a German Shepherd wearing a K9 SIA harness beside a dog unit vehicle at night",
    focus: "50% 28%",
  },
  handlerNightBond: {
    src: "/images/handler-k9-night-bond.jpg",
    width: 1086,
    height: 1448,
    alt: "Dog handler resting a hand on a long-haired German Shepherd that looks up at him, in front of a dog unit car with its kennel cage open",
    focus: "45% 35%",
  },
  dogUnitDusk: {
    src: "/images/dog-unit-bmw-dusk.jpg",
    width: 1536,
    height: 2048,
    alt: "German Shepherd security dog sitting beside a marked Security Dog Unit vehicle at a site compound at dusk",
    focus: "40% 75%",
  },
  handlerStreet: {
    src: "/images/handler-gsd-street.jpg",
    width: 1200,
    height: 1600,
    alt: "Pristine FM dog handler in a Dog Handler vest with a long-haired German Shepherd lying at his feet beside a dog unit car",
    focus: "50% 45%",
  },
  dogUnitNissan: {
    src: "/images/dog-unit-nissan.jpg",
    width: 1200,
    height: 1221,
    alt: "Grey dog unit car with Security Dog Unit livery and its boot open, parked on site",
    focus: "60% 60%",
  },
  dogUnitVan: {
    src: "/images/dog-unit-van.jpg",
    width: 900,
    height: 1600,
    alt: "White Dog Unit van with blue and yellow chequered markings",
    focus: "45% 50%",
  },
  dogUnitAudi: {
    src: "/images/dog-unit-audi.jpg",
    width: 1024,
    height: 768,
    alt: "Black estate dog unit car with Dog Unit door signs and its tailgate open",
    focus: "50% 55%",
  },
  patrolVanGate: {
    src: "/images/security-patrol-van-gate.jpg",
    width: 1200,
    height: 1600,
    alt: "White security patrol van parked by a site gate",
    focus: "40% 55%",
  },
  patrolVan: {
    src: "/images/security-patrol-van.jpg",
    width: 1200,
    height: 1600,
    alt: "Side of a white Security Patrol van in dappled light",
    focus: "55% 55%",
  },
  kennels: {
    src: "/images/k9-vehicle-kennels.jpg",
    width: 1200,
    height: 1600,
    alt: "Two large, ventilated dog cages fitted in the boot of a Pristine FM dog unit vehicle",
    focus: "50% 55%",
  },
  kennelsSite: {
    src: "/images/k9-vehicle-kennels-site.jpg",
    width: 900,
    height: 1600,
    alt: "Two large dog cages with a first-aid kit and fresh water in the boot of a Pristine FM dog unit car on a construction site",
    focus: "50% 45%",
  },
  officersStairwell: {
    src: "/images/security-officers-stairwell.jpg",
    width: 1200,
    height: 1600,
    alt: "Two Pristine FM security officers in black jackets, white shirts and black ties standing on a residential block landing beside a Floor 5 sign",
    focus: "50% 16%",
  },
  conciergeDesk: {
    src: "/images/concierge-front-desk.jpg",
    width: 768,
    height: 1024,
    alt: "Pristine FM concierge security officer on duty at a residential reception desk with computer monitor, phone and daily occurrence log book",
    focus: "50% 26%",
  },
  gsdGrass: {
    src: "/images/gsd-resting-grass.jpg",
    width: 1198,
    height: 1600,
    alt: "Long-haired German Shepherd lying down on grass on a long training line",
    focus: "50% 50%",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const videos = {
  nightPatrol: {
    src: "/video/night-patrol.mp4",
    poster: "/video/night-patrol-poster.jpg",
    width: 464,
    height: 832,
    duration: 19.5,
    title: "Night patrol, handler's view",
    description:
      "Handler's-eye view of a German Shepherd patrol dog working on a lead across grass and a roadside at night.",
  },
  handlerControl: {
    src: "/video/handler-control.mp4",
    poster: "/video/handler-control-poster.jpg",
    width: 480,
    height: 848,
    duration: 4,
    title: "Dog under handler control",
    description:
      "A dog handler in a hi-vis Dog Handler vest holds a German Shepherd on a short lead in a yard.",
  },
} as const;
