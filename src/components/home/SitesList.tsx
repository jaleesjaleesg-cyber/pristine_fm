import Link from "next/link";
import { SectionHeading } from "@/components/home/classic/Section";
import { Icon } from "@/components/ui/Icon";

const sites = [
  {
    title: "Construction sites",
    body: "Overnight, weekend and holiday-shutdown cover protecting excavators, generators, fuel bowsers, copper cable and site cabins.",
    href: "/construction-site-security/",
  },
  {
    title: "Industrial & logistics yards",
    body: "Foot patrols across distribution hubs, loading bays, parked HGV trailers, container yards and perimeter fencing.",
    href: "/manned-guarding/",
  },
  {
    title: "Vacant commercial units",
    body: "Visible boundary patrols and logged external inspections around empty warehouses, offices, pubs and redevelopment sites.",
    href: "/vacant-property-security/",
  },
  {
    title: "Commercial estates",
    body: "Out-of-hours perimeter, service-yard and car-park patrols across business parks and multi-tenant industrial estates.",
    href: "/commercial-property-security/",
  },
  {
    title: "Utility & solar sites",
    body: "Wide-area perimeter patrols for solar farms, substations, water works, telecoms sites and rural enabling-works boundaries.",
    href: "/patrol-dogs/",
  },
  {
    title: "Retail parks & dealerships",
    body: "High-visibility night patrols protecting vehicle forecourts, storage compounds, retail units and service yards.",
    href: "/static-site-security/",
  },
] as const;

export function SitesList() {
  return (
    <section aria-labelledby="sites-title" className="relative bg-bone py-20 text-graphite md:py-28 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="sites-title"
            tone="light"
            eyebrow="Industries & sites"
            index="06"
            title="Sites we protect"
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-graphite-muted lg:col-span-5">
            Canine security is most effective on large, isolated, high-risk or out-of-hours sites where physical perimeter
            cover and rapid detection matter.
          </p>
        </div>

        <div className="mt-14">
          <ul className="border-t border-graphite/15">
            {sites.map((s, i) => (
              <li key={s.title} className="border-b border-graphite/15">
                <Link
                  href={s.href}
                  className="group -mx-3 grid items-center gap-3 rounded-lg px-3 py-7 transition-colors duration-200 hover:bg-graphite/[0.03] md:grid-cols-[72px_1fr_1.2fr_48px] md:gap-8 md:py-8"
                >
                  <span className="font-label-classic tabular text-graphite-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display-classic text-[clamp(1.5rem,1.1rem+1.6vw,2.35rem)] leading-tight text-graphite transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
                    {s.title}
                  </span>
                  <span className="text-[0.98rem] leading-relaxed text-graphite-muted">{s.body}</span>
                  <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-graphite/20 text-graphite transition-colors duration-200 group-hover:border-cta group-hover:bg-cta group-hover:text-white md:flex">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
