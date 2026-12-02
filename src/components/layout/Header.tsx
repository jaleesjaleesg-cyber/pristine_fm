"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { contact, pricing, threatLevel, accreditations, whatsappLink } from "@/content/site";
import { navigation, primaryLinks, type NavGroup, type NavLink } from "@/content/services";
import { photos } from "@/content/media";
import { Logo } from "./Logo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { getLenis } from "@/components/providers/Providers";

const EASE = [0.16, 1, 0.3, 1] as const;
const SWEEP = [0.76, 0, 0.24, 1] as const;

function TopBar() {
  return (
    <div className="hidden h-[var(--topbar-h)] border-b border-line bg-ink text-muted md:block">
      <div className="wrap flex h-full items-center justify-between gap-6 font-label text-[0.68rem]">
        <div className="flex items-center gap-7">
          <a href={contact.phone.href} className="flex items-center gap-2.5 transition-colors hover:text-white">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2.4s_ease-out_infinite] rounded-full bg-signal" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            24/7 control room
            <span className="tabular text-white">{contact.phone.display}</span>
          </a>
          <Link href={pricing.guard.href} className="hidden transition-colors hover:text-white lg:inline">
            Guards from <span className="text-white">{pricing.guard.from}/hr</span>
          </Link>
          <Link href={pricing.dog.href} className="hidden transition-colors hover:text-white xl:inline">
            Dog teams from <span className="text-white">{pricing.dog.from}/hr</span>
          </Link>
        </div>
        <div className="flex items-center gap-7">
          <a
            href={accreditations.sia.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            SIA Approved Contractor <Icon name="arrowUpRight" size={12} />
          </a>
          <a
            href={threatLevel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            UK threat level
            <span className="border border-signal/60 px-1.5 py-px text-white">{threatLevel.level}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

const linkIcons: Record<string, IconName> = {
  "/k9-security/": "shield",
  "/patrol-dogs/": "paw",
  "/search-dogs/": "search",
  "/drug-detection-dogs/": "sniff",
  "/construction-site-security/": "crane",
  "/vacant-property-security/": "alert",
  "/commercial-property-security/": "building",
  "/static-site-security/": "eye",
  "/manned-guarding/": "users",
  "/waking-watch/": "clock",
  "/fire-marshals/": "fire",
};

/* Three link columns: dogs, sites, then guarding + fire stacked. */
const panelColumns: NavGroup[][] = [[navigation[0]], [navigation[1]], navigation.slice(2)];

function PanelLink({ l, pathname, onClose }: { l: NavLink; pathname: string; onClose: () => void }) {
  const active = pathname === l.href;
  return (
    <li>
      <Link
        href={l.href}
        onClick={onClose}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group/link flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]",
          active && "bg-white/[0.04]",
        )}
      >
        <Icon
          name={linkIcons[l.href] ?? "arrowRight"}
          size={19}
          strokeWidth={1.6}
          className="mt-px shrink-0 text-signal-hover transition-transform duration-300 ease-out-expo group-hover/link:scale-110"
        />
        <span>
          <span className={cn("block text-[0.92rem] font-semibold", active ? "text-signal-hover" : "text-white")}>{l.label}</span>
          {l.description && <span className="mt-0.5 block text-[0.8rem] leading-snug text-faint">{l.description}</span>}
        </span>
      </Link>
    </li>
  );
}

/** Rounded mega menu under the floating bar: three service columns and a quote call to action. */
function ServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="services-panel"
          initial={{ opacity: 0, y: -10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985, transition: { duration: 0.2, ease: EASE } }}
          transition={{ duration: 0.45, ease: EASE }}
          className="absolute inset-x-0 top-full origin-top pt-3"
        >
          <div className="grid grid-cols-4 overflow-hidden rounded-[28px] border border-dashed border-line-strong bg-[#0c0f15] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            {panelColumns.map((groups, ci) => (
              <motion.div
                key={ci}
                className="border-r border-dashed border-line-strong px-6 py-7"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE, delay: 0.06 + ci * 0.05 }}
              >
                {groups.map((g, gi) => (
                  <div key={g.label} className={cn(gi > 0 && "mt-6")}>
                    <p className="px-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-faint">{g.label}</p>
                    <ul className="mt-3">
                      {g.links.map((l) => (
                        <PanelLink key={l.href} l={l} pathname={pathname} onClose={onClose} />
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            ))}

            <div className="flex flex-col gap-4 p-5">
              <Link href="/get-a-quote/" onClick={onClose} className="group relative block min-h-[220px] flex-1 overflow-hidden rounded-[20px] bg-night-2">
                <Image
                  src={photos.handlerNight.src}
                  alt=""
                  fill
                  sizes="340px"
                  className="photo-grade object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                  style={{ objectPosition: photos.handlerNight.focus }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
                <span className="absolute inset-x-5 bottom-5">
                  <span className="text-[0.8rem] font-medium text-muted">Free site risk assessment</span>
                  <span className="mt-1 block text-[1.3rem] font-bold leading-tight text-white">Quote within 48 hours</span>
                </span>
              </Link>

              <ul className="grid grid-cols-2 gap-3">
                {[
                  { ...pricing.guard, label: "Guards from" },
                  { ...pricing.dog, label: "Dog teams from" },
                ].map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      onClick={onClose}
                      className="block rounded-2xl border border-dashed border-line-strong px-4 py-3 transition-colors hover:border-white/40"
                    >
                      <span className="block text-[0.75rem] text-faint">{p.label}</span>
                      <span className="mt-0.5 block text-[1.2rem] font-bold tabular text-white">
                        {p.from}
                        <span className="ml-0.5 text-[0.8rem] font-medium text-muted">/hr</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/get-a-quote/"
                  onClick={onClose}
                  className="flex h-11 items-center justify-center rounded-full bg-cta text-[0.88rem] font-semibold text-white transition-colors hover:bg-cta-hover hover:text-white"
                >
                  Get a quote
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-full border border-whatsapp/50 text-[0.88rem] font-semibold text-white transition-colors hover:bg-whatsapp/10"
                >
                  <Icon name="whatsapp" size={16} className="text-whatsapp" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={contact.phone.href}
              className="flex items-center gap-3 rounded-full border border-dashed border-line-strong bg-ink/90 py-2 pl-4 pr-5 text-[0.85rem] text-muted backdrop-blur transition-colors hover:text-white"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2.4s_ease-out_infinite] rounded-full bg-signal" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              24/7 UK control room · free to call
              <span className="font-semibold tabular text-white">{contact.phone.display}</span>
            </a>
            <Link
              href="/services/"
              onClick={onClose}
              className="flex items-center gap-2 rounded-full border border-dashed border-line-strong bg-ink/90 px-5 py-2 text-[0.85rem] text-muted backdrop-blur transition-colors hover:text-white"
            >
              View all services <Icon name="arrowRight" size={15} />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(navigation[0]?.label ?? null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: SWEEP }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink xl:hidden"
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-[var(--gutter)]">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-white"
              aria-label="Close menu"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-10" data-lenis-prevent>
            <ul className="border-b border-line">
              {[{ label: "K9 Security", href: "/k9-security/" }].map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link href={l.href} onClick={onClose} className="flex items-center justify-between py-4 font-display text-[2rem] text-white">
                    {l.label}
                    <Icon name="arrowRight" size={20} className="text-signal" />
                  </Link>
                </li>
              ))}
              {navigation.map((g, gi) => (
                <motion.li
                  key={g.label}
                  className="border-b border-line last:border-b-0"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + gi * 0.05, duration: 0.5, ease: EASE }}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left font-display text-[2rem] text-white"
                    aria-expanded={expanded === g.label}
                    onClick={() => setExpanded((v) => (v === g.label ? null : g.label))}
                  >
                    {g.label}
                    <Icon
                      name="plus"
                      size={22}
                      className={cn("text-signal transition-transform duration-300", expanded === g.label && "rotate-45")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === g.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              onClick={onClose}
                              aria-current={pathname === l.href ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between py-2.5 text-[1.05rem]",
                                pathname === l.href ? "text-white" : "text-muted",
                              )}
                            >
                              {l.label}
                              <Icon name="arrowRight" size={16} className="text-faint" />
                            </Link>
                          </li>
                        ))}
                        <li className="h-4" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </ul>
            <ul className="mt-2 grid grid-cols-2 gap-x-6">
              {[{ label: "All services", href: "/services/" }, ...primaryLinks, { label: "Get a quote", href: "/get-a-quote/" }].map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link href={l.href} onClick={onClose} className="block py-3.5 text-[1.05rem] font-medium text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <ButtonLink href={contact.phone.href} size="lg" icon="phone">
                Call 24/7 · {contact.phone.display}
              </ButtonLink>
              <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp" icon="whatsapp">
                Message on WhatsApp
              </ButtonLink>
              <p className="mt-3 font-label text-faint">
                <a className="text-muted" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const pathname = usePathname();
  const lastY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const goingDown = y > lastY.current;
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(goingDown && y > 520);
        if (goingDown && y > 520) setPanelOpen(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanelOpen(false);
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [panelOpen]);

  // Close menus after navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive = navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

  const linkCls = (active: boolean) =>
    cn(
      "flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[0.9rem] font-medium transition-colors",
      active ? "bg-white/[0.07] text-white" : "text-muted hover:bg-white/[0.05] hover:text-white",
    );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-full bg-cta px-4 py-2.5 font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo",
          hidden && !menuOpen && "-translate-y-[calc(100%+12px)]",
        )}
      >
        <TopBar />
        <div
          className="wrap relative pt-3"
          onMouseLeave={() => {
            closeTimer.current = window.setTimeout(() => setPanelOpen(false), 180);
          }}
          onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        >
          <div
            className={cn(
              "flex h-16 items-center justify-between gap-4 rounded-full border border-dashed pl-4 pr-2.5 backdrop-blur-md transition-[background-color,border-color] duration-500 sm:pl-5 xl:grid xl:grid-cols-[1fr_auto_1fr]",
              scrolled || panelOpen ? "border-line-strong bg-ink/90" : "border-white/20 bg-ink/55",
            )}
          >
            <div className="flex min-w-0 items-center gap-4">
              <Logo />
              <span className="hidden h-8 w-px bg-line-strong 2xl:block" aria-hidden="true" />
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2.5 transition-opacity hover:opacity-80 2xl:flex"
                title="SIA Approved Contractor – view register entry"
              >
                <span className="flex h-9 items-center rounded-[4px] bg-white px-1">
                  <Image src={accreditations.sia.logo} alt="" width={101} height={122} className="h-7 w-auto" sizes="24px" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.75rem] font-semibold text-white">SIA Approved Contractor</span>
                  <span className="block text-[0.68rem] text-faint">NASDU member {accreditations.nasdu.membership}</span>
                </span>
              </a>
            </div>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5">
                <li onMouseEnter={() => setPanelOpen(false)}>
                  <Link href="/k9-security/" className={linkCls(pathname === "/k9-security/")}>
                    K9 Security
                  </Link>
                </li>
                <li onMouseEnter={() => setPanelOpen(true)}>
                  <button
                    type="button"
                    aria-expanded={panelOpen}
                    aria-controls="services-panel"
                    onClick={() => setPanelOpen((v) => !v)}
                    className={linkCls(servicesActive || panelOpen)}
                  >
                    Services
                    <Icon name="chevronDown" size={14} strokeWidth={2} className={cn("transition-transform duration-300", panelOpen && "rotate-180")} />
                  </button>
                </li>
                {primaryLinks.map((l) => {
                  const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                  return (
                    <li key={l.href} onMouseEnter={() => setPanelOpen(false)}>
                      <Link href={l.href} className={linkCls(active)}>
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-2">
              <Link
                href="/get-a-quote/"
                className="flex h-11 items-center gap-2 rounded-full bg-cta px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-cta-hover max-sm:hidden hover:text-white"
              >
                Get a quote
                <Icon name="arrowRight" size={15} />
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cta text-white sm:hidden"
                aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
              >
                <Icon name="phone" size={18} />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-white xl:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Icon name="menu" size={20} />
              </button>
            </div>
          </div>
          <div className="hidden xl:block">
            <ServicesPanel open={panelOpen} onClose={closePanel} pathname={pathname} />
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
