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
  "traveller-eviction-commercial-land-uk": "Law and Compliance",
};

/** Original company photography used as cover images, matched to each topic. */
const covers: Record<string, PhotoKey> = {
  "bs-8517-security-dogs": "handlerNight",
  "choose-security-dog-company-uk": "handlerNightBond",
  "christmas-security-dog-cover": "dogUnitDusk",
  "christmas-shutdown-site-security": "kennelsSite",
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
  "traveller-eviction-commercial-land-uk": "handlerMalinoisSite",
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

/**
 * Shorter titles for search results. The on-page headline keeps the full
 * original title; Google truncates titles longer than about 60 characters.
 */
const searchTitles: Record<string, string> = {
  "bs-8517-security-dogs": "BS 8517 Explained: The British Standard for Security Dogs",
  "choose-security-dog-company-uk": "How to Choose a Security Dog Company: 12 Checks",
  "christmas-security-dog-cover": "Christmas Security Dog Cover: Booking and Rotas",
  "christmas-shutdown-site-security": "Christmas Shutdown Site Security Checklist",
  "guard-dogs-act-1975": "Guard Dogs Act 1975 Explained: The Law for UK Sites",
  "how-security-dog-patrols-work": "How Do Security Dog Patrols Work?",
  "security-dog-handler-cost": "How Much Does a Security Dog Handler Cost?",
  "security-dog-welfare": "How Security Dogs Are Looked After: Welfare Standards",
  "security-dogs-construction-sites": "Security Dogs for Construction Sites",
  "security-dogs-vs-cctv": "Security Dogs vs CCTV vs Guards: Which Is Right?",
  "squatters-commercial-property": "Squatters in Commercial Property: Prevention and the Law",
  "stalled-construction-site-insolvency-security": "Securing Stalled Sites After Contractor Insolvency",
  "traveller-eviction-commercial-land-uk": "Traveller Eviction on Commercial Land UK: Law & Security",
  "types-of-security-dogs": "Patrol, Search or Drug Detection Dogs: Which Do You Need?",
  "west-bromwich-arson-probe-derelict": "West Bromwich Arson: Securing Stalled and Vacant Sites",
  "winter-dark-nights-site-security-patrol-dogs": "Dark Nights Site Security: Perimeters After 4pm",
};

export function searchTitle(post: Pick<Post, "slug" | "title">) {
  return searchTitles[post.slug] ?? post.title;
}

/** Guides linked from service pages on the live site. */
export const featuredGuides = [
  "christmas-security-dog-cover",
  "security-dog-welfare",
  "how-security-dog-patrols-work",
];
