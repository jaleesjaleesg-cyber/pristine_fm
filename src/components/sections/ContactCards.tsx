import { contact, offices, whatsappLink } from "@/content/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const channels: { label: string; value: string; href: string; icon: IconName; note?: string; accent?: boolean; external?: boolean }[] = [
  { label: "24/7 control room", value: contact.phone.display, href: contact.phone.href, icon: "phone", note: "Free to call, day and night", accent: true },
  { label: "WhatsApp dispatch (24/7)", value: contact.whatsapp.display, href: whatsappLink(), icon: "whatsapp", note: "Send site photos and details", external: true },
  { label: "Mobile", value: contact.mobile.display, href: contact.mobile.href, icon: "phone" },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: "mail" },
];

export function ContactCards() {
  return (
    <div>
      <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
        {channels.map((c) => (
          <StaggerItem as="li" key={c.label}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group flex h-full flex-col rounded-xl border p-5 transition-colors ${
                c.accent ? "border-cta bg-cta text-white hover:bg-cta-hover" : "border-line bg-night-2 hover:border-line-strong"
              } hover:text-white`}
            >
              <span className="flex items-center justify-between">
                <span className={`font-label ${c.accent ? "text-white/80" : "text-faint"}`}>{c.label}</span>
                <Icon name={c.icon} size={20} className={c.icon === "whatsapp" ? "text-whatsapp" : c.accent ? "text-white" : "text-steel-light"} />
              </span>
              <span className={`mt-4 font-display text-white ${c.value.length > 16 ? "text-base [overflow-wrap:anywhere] md:text-lg" : "text-xl md:text-2xl"}`}>{c.value}</span>
              {c.note && <span className={`mt-1 text-sm ${c.accent ? "text-white/80" : "text-muted"}`}>{c.note}</span>}
            </a>
          </StaggerItem>
        ))}
      </Stagger>
      <Stagger as="ul" className="mt-3 grid gap-3 sm:grid-cols-3">
        {offices.map((o) => (
          <StaggerItem as="li" key={o.city} className="rounded-xl border border-line bg-night-2/60 p-5">
            <p className="flex items-center gap-2 font-label text-white">
              <Icon name="pin" size={15} className="text-signal" /> {o.label}
            </p>
            <address className="mt-2 text-sm not-italic leading-relaxed text-muted">
              {o.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
