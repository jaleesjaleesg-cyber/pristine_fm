import Image from "next/image";
import { accreditations, company } from "@/content/site";
import { Section, SectionHeading } from "@/components/home/classic/Section";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Counter } from "@/components/motion/Counter";
import { LazyShield } from "@/components/three/LazyShield";

const standards: { title: string; body: string; icon: IconName }[] = [
  { title: "BS 7858 vetted", body: "Officers and handlers are BS 7858 vetted, with SIA licence verification and right-to-work checks." },
  { title: "Guard Dogs Act 1975", body: "Dogs stay under the handler’s direct control at all times, never roam free, and warning signs go up at site entrances." },
  { title: "Directly employed handlers", body: "Our handlers are employed directly (PAYE), not agency." },
  { title: "Registered with the ICO", body: "Personal data handled under the UK GDPR and the Data Protection Act 2018." },
].map((s, i) => ({ ...s, icon: (["shield", "paw", "users", "doc"] as IconName[])[i] }));

export function Standards({ index = "07" }: { index?: string }) {
  return (
    <Section tone="night" grid aria-labelledby="standards-title">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="standards-title"
              eyebrow="Experience & accreditation"
              index={index}
              title="Approved, accredited and accountable"
              lede={`For ${company.yearsProtecting} years, ${company.name} has protected sites across Northern England, the Midlands, Scotland and Greater London. We are an SIA Approved Contractor, and K9 dog units now lead what we do.`}
            />
            <Reveal delay={0.2} className="relative mt-6">
              <LazyShield className="h-[260px] lg:h-[360px]" />
              <div className="mt-2 flex items-end gap-4 lg:absolute lg:bottom-2 lg:left-0 lg:mt-0">
                <span className="font-display-classic text-[6rem] leading-[0.8] tracking-[-0.05em] text-white">
                  <Counter to={17} />
                </span>
                <span className="pb-1 text-muted">
                  years
                  <br />
                  protecting UK sites
                </span>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <Reveal className="sm:col-span-1">
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-night-2 p-7 transition-colors hover:border-line-strong"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-lg bg-white p-2">
                  <Image src={accreditations.sia.logo} alt="SIA Approved Contractor logo" width={101} height={122} className="h-16 w-auto" />
                </span>
                <span className="mt-6 text-xl font-bold text-white">SIA Approved Contractor</span>
                <span className="mt-2 text-sm leading-relaxed text-muted">
                  Independent proof that our governance and service delivery meet the standard.
                </span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-steel-light group-hover:text-white">
                  Verify on the live Home Office register <Icon name="arrowUpRight" size={16} />
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-night-2 p-7 transition-colors hover:border-line-strong"
              >
                <span className="flex h-20 items-center rounded-lg bg-white px-3">
                  <Image src={accreditations.nasdu.logo} alt="NASDU logo" width={535} height={210} className="h-14 w-auto" />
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
            </Reveal>
            <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:col-span-2 sm:grid-cols-2">
              {standards.map((s) => (
                <StaggerItem key={s.title} className="flex gap-4 bg-night-2 p-6">
                  <Icon name={s.icon} size={22} className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    <span className="block font-bold text-white">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{s.body}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </Section>
  );
}
