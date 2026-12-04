"use client";

import Image from "next/image";
import { accreditations, company } from "@/content/site";
import { SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

const standards: { title: string; body: string; icon: IconName }[] = [
  { title: "BS 7858 vetted", body: "Officers and handlers are BS 7858 vetted, with SIA licence verification and right-to-work checks.", icon: "shield" },
  { title: "Guard Dogs Act 1975", body: "Dogs stay under the handler’s direct control at all times, never roam free, and warning signs go up at site entrances.", icon: "paw" },
  { title: "Purpose-fitted K9 vehicles", body: "Ventilated, temperature-managed kennelling, fresh water and first-aid equipment carried on every deployment.", icon: "van" },
];

function Credential({
  href,
  logo,
  logoClass,
  plateClass,
  title,
  reference,
  body,
  action,
  isMinimal,
  sharp,
}: {
  href?: string;
  logo: { src: string; width: number; height: number; alt: string };
  logoClass: string;
  plateClass: string;
  title: string;
  reference: string;
  body: string;
  action?: string;
  isMinimal: boolean;
  sharp: boolean;
}) {
  const inner = (
    <span
      className={cn(
        "grid h-full gap-6 border p-6 transition-colors duration-300 sm:grid-cols-[132px_1fr] md:p-7",
        isMinimal
          ? cn(
              "border-[var(--t-border)] bg-[var(--t-surface)] group-hover:[border-color:color-mix(in_srgb,var(--t-ink)_40%,transparent)]",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )
          : "border-line bg-night group-hover:border-line-strong group-hover:bg-night-2",
      )}
    >
      <span
        className={cn(
          "flex h-28 items-center justify-center",
          isMinimal
            ? cn("border border-[var(--t-border)] bg-[var(--t-bg)]", sharp ? "rounded-[2px]" : "rounded")
            : "bg-white",
          plateClass,
        )}
      >
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={logoClass} />
      </span>
      <span className="flex flex-col">
        <span className={cn("font-label", isMinimal ? "text-[var(--t-faint)]" : "text-faint")}>{reference}</span>
        <span
          className={cn(
            "mt-2 leading-tight",
            isMinimal
              ? "font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.65rem] tracking-[-0.015em] text-[var(--t-ink)]"
              : "font-display text-[1.9rem] leading-none text-white",
          )}
        >
          {title}
        </span>
        <span className={cn("mt-3 text-[0.95rem] leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-muted")}>
          {body}
        </span>
        {action && (
          <span
            className={cn(
              "mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold",
              isMinimal ? "text-[var(--t-ink)] group-hover:underline underline-offset-4" : "text-steel-light group-hover:text-white",
            )}
          >
            {action} <Icon name="arrowUpRight" size={15} />
          </span>
        )}
      </span>
    </span>
  );
  return (
    <TiltCard className="group h-full">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
          {inner}
        </a>
      ) : (
        inner
      )}
    </TiltCard>
  );
}

export function Credentials({ index }: { index?: string }) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  return (
    <section
      aria-labelledby="standards-title"
      className={cn(
        "relative py-20 md:py-28 lg:py-36",
        isMinimal ? "border-t border-[var(--t-border)] bg-[var(--t-bg)] text-[var(--t-ink)]" : "bg-ink text-text",
      )}
    >
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="standards-title"
              eyebrow="Experience & accreditation"
              index={index}
              title="Approved, accredited and accountable"
              lede={`For ${company.yearsProtecting} years, ${company.name} has protected sites across Northern England, the Midlands, Scotland and Greater London. Every claim below can be checked at source.`}
            />
            <Stagger as="ul" className={cn("mt-12 border-t", isMinimal ? "border-[var(--t-border)]" : "border-line")}>
              {standards.map((s) => (
                <StaggerItem
                  as="li"
                  key={s.title}
                  className={cn(
                    "grid grid-cols-[28px_1fr] gap-4 border-b py-5",
                    isMinimal ? "border-[var(--t-border)]" : "border-line",
                  )}
                >
                  <Icon name={s.icon} size={20} className={cn("mt-0.5", isMinimal ? "text-[var(--t-ink)]" : "text-signal")} />
                  <span>
                    <span className={cn("block font-semibold", isMinimal ? "text-[var(--t-ink)]" : "text-white")}>{s.title}</span>
                    <span className={cn("mt-1 block text-[0.95rem] leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-muted")}>
                      {s.body}
                    </span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-7">
          <Reveal>
            <Credential
              isMinimal={isMinimal}
              sharp={sharp}
              href={accreditations.sia.registerUrl}
              logo={{ src: accreditations.sia.logo, width: 101, height: 122, alt: "SIA Approved Contractor logo" }}
              logoClass="h-20 w-auto"
              plateClass="p-3"
              reference="Security Industry Authority · Home Office"
              title="SIA Approved Contractor"
              body="Independent proof that our governance and service delivery meet the standard. Check our entry on the live register."
              action="Verify on the Home Office register"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Credential
              isMinimal={isMinimal}
              sharp={sharp}
              href={accreditations.nasdu.certificateUrl}
              logo={{ src: accreditations.nasdu.logo, width: 535, height: 210, alt: "NASDU logo" }}
              logoClass="h-auto w-full"
              plateClass="px-3"
              reference={`Membership ${accreditations.nasdu.membership} · valid until ${accreditations.nasdu.validUntil}`}
              title="NASDU Associate Company Member"
              body={`The National Association of Security Dog Users. Our handlers hold the ${accreditations.nasdu.handlerAward}.`}
              action="View membership certificate"
            />
          </Reveal>
          <Reveal delay={0.16}>
            <Credential
              isMinimal={isMinimal}
              sharp={sharp}
              logo={{ src: accreditations.ico.logo, width: 400, height: 225, alt: "ICO logo" }}
              logoClass="h-auto w-full"
              plateClass="px-4"
              reference="Information Commissioner’s Office"
              title="ICO registered"
              body="Registered with the Information Commissioner’s Office. Personal data is handled under the UK GDPR and the Data Protection Act 2018."
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
