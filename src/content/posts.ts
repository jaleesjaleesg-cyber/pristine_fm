import raw from "./posts.json";
import type { PhotoKey } from "./media";

/**
 * Blog posts migrated from the existing WordPress site. Article bodies were
 * extracted from the live pages and sanitised to a small tag whitelist; the
 * URLs are unchanged (/{slug}/) so existing rankings and links keep working.
 */

type RawPost = {
  slug: string;
  title: string;
  description: string | null;
  published: string | null;
  modified: string | null;
  readMinutes: number | null;
  html: string;
};

export type Post = RawPost & {
  category: "Site Security Guides" | "Law and Compliance";
  cover: PhotoKey;
};

const categories: Record<string, Post["category"]> = {
  "bs-8517-security-dogs": "Law and Compliance",
  "guard-dogs-act-1975": "Law and Compliance",
  "squatters-commercial-property": "Law and Compliance",
};

/** Original company photography used as cover images, matched to each topic. */
const covers: Record<string, PhotoKey> = {
  "bs-8517-security-dogs": "handlerNight",
  "choose-security-dog-company-uk": "handlerNightBond",
  "christmas-security-dog-cover": "dogUnitDusk",
  "christmas-shutdown-site-security": "kennelsSite",
  "drug-detection-dogs-events": "handlerStreet",
  "fuel-cable-theft-prevention": "patrolVanGate",
  "guard-dogs-act-1975": "dogUnitNissan",
  "how-security-dog-patrols-work": "dogUnitDusk",
  "plant-theft-prevention": "kennelsSite",
  "security-dog-handler-cost": "handlerNight",
  "security-dog-welfare": "kennels",
  "security-dogs-construction-sites": "dogUnitVan",
  "security-dogs-vs-cctv": "dogUnitAudi",
  "squatters-commercial-property": "dogUnitNissan",
  "stalled-construction-site-insolvency-security": "patrolVan",
  "types-of-security-dogs": "handlerNightBond",
  "west-bromwich-arson-probe-derelict": "patrolVanGate",
  "winter-dark-nights-site-security-patrol-dogs": "handlerStreet",
};

export const posts: Post[] = (raw as RawPost[])
  .map((p) => ({
    ...p,
    category: categories[p.slug] ?? "Site Security Guides",
    cover: covers[p.slug] ?? "handlerNight",
  }))
  .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(new Date(iso));
}

/** Guides linked from service pages on the live site. */
export const featuredGuides = [
  "christmas-security-dog-cover",
  "security-dog-welfare",
  "how-security-dog-patrols-work",
];
