import Image from "next/image";
import { accreditations, company } from "@/content/site";
import { Section, SectionHeading } from "@/components/home/classic/Section";
import { Icon, type IconName } from "@/components/ui/Icon";

const standards: { title: string; body: string; icon: IconName }[] = [
  {
    title: "BS 7858 vetted",
    body: "Officers and handlers are BS 7858 vetted, with SIA licence verification and right-to-work checks.",
    icon: "shield",
  },
  {
    title: "Guard Dogs Act 1975",
    body: "Dogs stay under the handler’s direct control at all times, never roam free, and warning signs go up at site entrances.",
    icon: "paw",
  },
  {
    title: "Purpose-fitted K9 vehicles",
    body: "Ventilated, temperature-managed kennelling, fresh water and first-aid equipment carried on every deployment.",
    icon: "van",
  },
  {
    title: "Registered with the ICO",
    body: "Personal data handled under the UK GDPR and the Data Protection Act 2018.",
    icon: "doc",
  },
];

export function Standards({ index = "07" }: { index?: string }) {
  return (
    <Section tone="night" aria-labelledby="standards-title">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <SectionHeading
              id="standards-title"
              eyebrow="Experience & accreditation"
              index={index}
              title="Approved, accredited and accountable"
              lede={`For ${company.yearsProtecting} years, ${company.name} has protected sites across Northern England, the Midlands, Scotland and Greater London. We are an SIA Approved Contractor, and K9 dog units now lead what we do.`}
            />

            <div className="mt-10 flex items-center gap-6 rounded-xl border border-line bg-night-2 p-6 sm:p-7">
              <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-lg border border-line bg-ink p-3">
                <Image
                  src="/brand/shield.png"
                  alt="Pristine FM shield crest"
                  width={240}
                  height={280}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display-classic tabular text-[3.5rem] leading-none tracking-[-0.04em] text-white">
                  {company.yearsProtecting}+
                </p>
                <p className="mt-2 text-sm leading-snug text-muted">
                  years protecting commercial, construction and vacant sites across the UK
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <a
              href={accreditations.sia.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-line bg-night-2 p-7 transition-colors hover:border-line-strong"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-lg bg-white p-2">
                <Image
                  src={accreditations.sia.logo}
                  alt="SIA Approved Contractor logo"
                  width={101}
                  height={122}
                  className="h-16 w-auto"
                />
              </span>
              <span className="mt-6 text-xl font-bold text-white">SIA Approved Contractor</span>
              <span className="mt-2 text-sm leading-relaxed text-muted">
                Independent proof that our governance and service delivery meet the standard.
              </span>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-steel-light group-hover:text-white">
                Verify on the live Home Office register <Icon name="arrowUpRight" size={16} />
              </span>
            </a>

            <a
              href={accreditations.nasdu.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-line bg-night-2 p-7 transition-colors hover:border-line-strong"
            >
              <span className="flex h-20 w-fit items-center rounded-lg bg-white px-3">
                <Image
                  src={accreditations.nasdu.logo}
                  alt="NASDU logo"
                  width={535}
                  height={210}
                  className="h-14 w-auto"
                />
              </span>
              <span className="mt-6 text-xl font-bold text-white">NASDU Associate Company Member</span>
              <span className="mt-2 text-sm leading-relaxed text-muted">
                Membership {accreditations.nasdu.membership}, certificate valid until {accreditations.nasdu.validUntil}. Our
                handlers hold the {accreditations.nasdu.handlerAward}.
              </span>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-steel-light group-hover:text-white">
                View membership certificate <Icon name="arrowUpRight" size={16} />
              </span>
            </a>

            <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:col-span-2 sm:grid-cols-2">
              {standards.map((s) => (
                <div key={s.title} className="flex gap-4 bg-night-2 p-6">
                  <Icon name={s.icon} size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-bold text-white">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{s.body}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
