"use client";

import Link from "next/link";
import { contact, offices, whatsappLink } from "@/content/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

const channels: { label: string; value: string; href: string; icon: IconName; note?: string; accent?: boolean; external?: boolean }[] = [
  { label: "24/7 control room", value: contact.phone.display, href: contact.phone.href, icon: "phone", note: "Free to call, day and night", accent: true },
  { label: "WhatsApp dispatch (24/7)", value: contact.whatsapp.display, href: whatsappLink(), icon: "whatsapp", note: "Send site photos and details", external: true },
  { label: "Mobile", value: contact.mobile.display, href: contact.mobile.href, icon: "phone" },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: "mail" },
];

export function ContactCards() {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";

  return (
    <div>
      <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
        {channels.map((c) => (
          <StaggerItem as="li" key={c.label}>
            <a
              href={c.href}
              data-surface={isMinimal && c.accent ? "dark" : undefined}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "group flex h-full flex-col border p-5 transition-colors",
                isMinimal
                  ? cn(
                      sharp ? "rounded-[2px]" : "rounded-lg",
                      c.accent
                        ? "border-[var(--t-cta)] bg-[var(--t-cta)] text-[var(--t-cta-text)] hover:border-[var(--t-cta-hover)] hover:bg-[var(--t-cta-hover)]"
                        : "border-[var(--t-border)] bg-[var(--t-surface)] text-[var(--t-ink)] hover:border-[var(--t-ink)]",
                    )
                  : cn(
                      "rounded-xl hover:text-white",
                      c.accent
                        ? "border-cta bg-cta text-white hover:bg-cta-hover"
                        : "border-line bg-night-2 hover:border-line-strong",
                    ),
              )}
            >
              <span className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-label",
                    isMinimal
                      ? c.accent
                        ? "text-[var(--t-cta-text)] opacity-75"
                        : "text-[var(--t-faint)]"
                      : c.accent
                        ? "text-white/80"
                        : "text-faint",
                  )}
                >
                  {c.label}
                </span>
                <Icon
                  name={c.icon}
                  size={20}
                  className={
                    c.icon === "whatsapp"
                      ? isMinimal
                        ? "text-[#15803d]"
                        : "text-whatsapp"
                      : c.accent
                        ? isMinimal
                          ? "text-[var(--t-cta-text)]"
                          : "text-white"
                        : isMinimal
                          ? "text-[var(--t-muted)]"
                          : "text-steel-light"
                  }
                />
              </span>
              <span
                className={cn(
                  "mt-4",
                  isMinimal ? "font-semibold tracking-[-0.015em]" : "font-display",
                  c.accent ? (isMinimal ? "text-[var(--t-cta-text)]" : "text-white") : isMinimal ? "text-[var(--t-ink)]" : "text-white",
                  c.value.length > 16 ? "text-base [overflow-wrap:anywhere] md:text-lg" : "text-xl md:text-2xl",
                )}
              >
                {c.value}
              </span>
              {c.note && (
                <span
                  className={cn(
                    "mt-1 text-sm",
                    isMinimal
                      ? c.accent
                        ? "text-[var(--t-cta-text)] opacity-80"
                        : "text-[var(--t-muted)]"
                      : c.accent
                        ? "text-white/80"
                        : "text-muted",
                  )}
                >
                  {c.note}
                </span>
              )}
            </a>
          </StaggerItem>
        ))}
      </Stagger>
      <Stagger as="ul" className="mt-3 grid gap-3 sm:grid-cols-3">
        {offices.map((o) => (
          <StaggerItem
            as="li"
            key={o.city}
            className={cn(
              "flex flex-col border p-5",
              isMinimal
                ? cn("border-[var(--t-border)] bg-[var(--t-surface)]", sharp ? "rounded-[2px]" : "rounded-lg")
                : "rounded-xl border-line bg-night-2/60",
            )}
          >
            <p className={cn("flex items-center gap-2 font-label", isMinimal ? "text-[var(--t-ink)]" : "text-white")}>
              <Icon name="pin" size={15} className={isMinimal ? "text-[var(--t-muted)]" : "text-signal"} /> {o.label}
            </p>
            <address className={cn("mt-2 text-sm not-italic leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-muted")}>
              {o.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            {o.city === "Manchester" && (
              <Link
                href="/manchester/"
                className={cn(
                  "mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold underline-offset-4 hover:underline",
                  isMinimal ? "text-[var(--t-ink)]" : "text-white hover:text-muted",
                )}
              >
                Manchester coverage →
              </Link>
            )}
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
