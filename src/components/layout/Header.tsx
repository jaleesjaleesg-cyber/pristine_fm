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
import { useSiteTheme } from "@/components/theme/ThemeProvider";

const EASE = [0.16, 1, 0.3, 1] as const;
const SWEEP = [0.76, 0, 0.24, 1] as const;

const linkIcons: Record<string, IconName> = {
  "/k9-security/": "shield",
  "/patrol-dogs/": "paw",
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

const minimalNavLinks: NavLink[] = [
  { label: "Manchester", href: "/manchester/" },
  { label: "About", href: "/about-us/" },
  { label: "Blog", href: "/blogs/" },
  { label: "Contact", href: "/contact-us/" },
];

/* ──────────────────────────────────────────────────────────────────────────
   Theme 1: Classic Dark Header (cleaned up and calmed down)
   ────────────────────────────────────────────────────────────────────────── */

function TopBar() {
  return (
    <div className="hidden h-[var(--topbar-h)] border-b border-line bg-ink text-muted md:block">
      <div className="wrap flex h-full items-center justify-between gap-6 font-label text-[0.68rem]">
        <div className="flex items-center gap-7">
          <a href={contact.phone.href} className="flex items-center gap-2.5 transition-colors hover:text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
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
          <div className="grid grid-cols-4 overflow-hidden rounded-[28px] border border-dashed border-line-strong bg-[#141414] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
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
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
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

function ClassicMobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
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
              <li className="border-b border-line">
                <Link href="/k9-security/" onClick={onClose} className="flex items-center justify-between py-4 font-display text-[2rem] text-white">
                  K9 Security
                  <Icon name="arrowRight" size={20} className="text-signal" />
                </Link>
              </li>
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

function ClassicHeader() {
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

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive =
    navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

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
            <div className="flex min-w-0 items-center">
              <Logo />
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
      <ClassicMobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 2: Calm Editorial Minimal Header (sticky warm-alabaster bar)
   ────────────────────────────────────────────────────────────────────────── */

function MinimalServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="minimal-services-panel"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.16, ease: EASE } }}
          transition={{ duration: 0.24, ease: EASE }}
          className="absolute inset-x-0 top-full pt-2.5"
        >
          <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-[#E6E4DE] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-3 divide-x divide-[#E6E4DE]">
              {panelColumns.map((groups, ci) => (
                <div key={ci} className="p-6">
                  {groups.map((g, gi) => (
                    <div key={g.label} className={cn(gi > 0 && "mt-6 border-t border-[#E6E4DE] pt-5")}>
                      <p className="px-2.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#595959]">{g.label}</p>
                      <ul className="mt-2.5 space-y-0.5">
                        {g.links.map((l) => {
                          const active = pathname === l.href;
                          return (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "block rounded-md px-2.5 py-2 transition-colors",
                                  active ? "bg-[#F3F1EC] text-[#171717]" : "hover:bg-[#FAF9F6]",
                                )}
                              >
                                <span className="block text-[0.9rem] font-medium text-[#171717]">{l.label}</span>
                                {l.description && <span className="mt-0.5 block text-[0.78rem] leading-snug text-[#595959]">{l.description}</span>}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#E6E4DE] bg-[#FAF9F6] px-6 py-3 text-[0.82rem]">
              <p className="text-[#525252]">
                Guards from <span className="font-medium tabular text-[#171717]">{pricing.guard.from}/hr</span>
                <span className="mx-2 text-[#D6D3CB]" aria-hidden="true">
                  ·
                </span>
                Patrol dog teams from <span className="font-medium tabular text-[#171717]">{pricing.dog.from}/hr</span>
              </p>
              <Link
                href="/services/"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-medium text-[#171717] transition-colors hover:text-[#525252]"
              >
                All services <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MinimalMobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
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
          id="minimal-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col bg-[#FAF9F6] text-[#171717] lg:hidden"
        >
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#E6E4DE] px-[var(--gutter)]">
            <Logo tone="dark" minimal />
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D6D3CB] text-[#171717] transition-colors hover:border-[#171717]"
              aria-label="Close menu"
            >
              <Icon name="close" size={19} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-12 pt-2" data-lenis-prevent>
            <ul className="divide-y divide-[#E6E4DE] border-b border-[#E6E4DE]">
              <li>
                <Link
                  href="/k9-security/"
                  onClick={onClose}
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[1.1rem] font-medium text-[#171717]"
                >
                  K9 Security
                  <Icon name="arrowRight" size={16} className="text-[#595959]" />
                </Link>
              </li>
              {navigation.map((g) => {
                const isOpen = expanded === g.label;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-[1.1rem] font-medium text-[#171717]"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded((v) => (v === g.label ? null : g.label))}
                    >
                      {g.label}
                      <Icon
                        name="plus"
                        size={17}
                        className={cn("text-[#595959] transition-transform duration-200", isOpen && "rotate-45 text-[#171717]")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="overflow-hidden pb-3"
                        >
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-2 text-[0.95rem]",
                                  pathname === l.href ? "font-medium text-[#171717]" : "text-[#525252]",
                                )}
                              >
                                {l.label}
                                <Icon name="arrowRight" size={14} className="text-[#595959]" />
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <ul className="divide-y divide-[#E6E4DE] border-b border-[#E6E4DE]">
              {[{ label: "All services", href: "/services/" }, ...minimalNavLinks].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-[1rem]",
                      pathname === l.href ? "font-medium text-[#171717]" : "text-[#525252]",
                    )}
                  >
                    {l.label}
                    <Icon name="arrowRight" size={14} className="text-[#595959]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-2.5">
              <Link
                href="/get-a-quote/"
                onClick={onClose}
                className="flex h-11 items-center justify-center rounded-md bg-[#171717] px-5 text-[0.92rem] font-medium text-white transition-colors hover:bg-[#2E2E2E]"
              >
                Get a quote
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#D6D3CB] bg-white px-5 text-[0.9rem] font-medium tabular text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Icon name="phone" size={15} className="text-[#525252]" />
                24/7 control room · {contact.phone.display}
              </a>
              <div className="flex items-center justify-between pt-2 text-[0.82rem] text-[#525252]">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#171717]">
                  WhatsApp
                </a>
                <a href={`mailto:${contact.email}`} className="hover:text-[#171717]">
                  {contact.email}
                </a>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MinimalHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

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

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive =
    navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

  const navLinkCls = (active: boolean) =>
    cn(
      "relative flex h-10 items-center gap-1 whitespace-nowrap px-2.5 text-[0.88rem] font-medium transition-colors",
      active
        ? "text-[#171717] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[1.5px] after:bg-[#171717]"
        : "text-[#525252] hover:text-[#171717]",
    );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-[#171717] px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 h-[76px] border-b border-[#E6E4DE] bg-[#FAF9F6]/92 backdrop-blur-md"
        onMouseLeave={() => {
          closeTimer.current = window.setTimeout(() => setPanelOpen(false), 160);
        }}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        <div className="wrap relative flex h-full items-center justify-between gap-6">
          <div className="flex shrink-0 items-center">
            <Logo tone="dark" minimal />
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              <li onMouseEnter={() => setPanelOpen(false)}>
                <Link href="/k9-security/" aria-current={pathname === "/k9-security/" ? "page" : undefined} className={navLinkCls(pathname === "/k9-security/")}>
                  K9 Security
                </Link>
              </li>
              <li onMouseEnter={() => setPanelOpen(true)}>
                <button
                  type="button"
                  aria-expanded={panelOpen}
                  aria-controls="minimal-services-panel"
                  onClick={() => setPanelOpen((v) => !v)}
                  className={navLinkCls(servicesActive || panelOpen)}
                >
                  Services
                  <Icon
                    name="chevronDown"
                    size={13}
                    strokeWidth={1.8}
                    className={cn("text-[#595959] transition-transform duration-200", panelOpen && "rotate-180 text-[#171717]")}
                  />
                </button>
              </li>
              {minimalNavLinks.map((l) => {
                const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                return (
                  <li key={l.href} onMouseEnter={() => setPanelOpen(false)}>
                    <Link href={l.href} aria-current={active ? "page" : undefined} className={navLinkCls(active)}>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 xl:gap-5">
            <a
              href={contact.phone.href}
              className="hidden items-center gap-1.5 whitespace-nowrap text-[0.86rem] font-medium tabular text-[#525252] transition-colors hover:text-[#171717] lg:inline-flex"
            >
              {contact.phone.display}
            </a>
            <Link
              href="/get-a-quote/"
              className="hidden h-9 items-center justify-center rounded-md bg-[#171717] px-4 py-2 text-[0.86rem] font-medium text-white transition-colors hover:bg-[#2E2E2E] sm:inline-flex"
            >
              Get a quote
            </Link>
            <a
              href={contact.phone.href}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D6D3CB] bg-white text-[#171717] sm:hidden"
              aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
            >
              <Icon name="phone" size={17} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D6D3CB] bg-white text-[#171717] transition-colors hover:border-[#171717] lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="minimal-mobile-menu"
            >
              <Icon name="menu" size={18} />
            </button>
          </div>

          <div className="hidden lg:block">
            <MinimalServicesPanel open={panelOpen} onClose={closePanel} pathname={pathname} />
          </div>
        </div>
      </header>
      <MinimalMobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 3: Corporate British Navy & White Header
   ────────────────────────────────────────────────────────────────────────── */

function CorporateServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="corporate-services-panel"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.16, ease: EASE } }}
          transition={{ duration: 0.22, ease: EASE }}
          className="absolute inset-x-0 top-full pt-2"
        >
          <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-[#DCE3EC] border-t-2 border-t-[#0F1F36] bg-white shadow-[0_16px_42px_-12px_rgba(15,31,54,0.16)]">
            <div className="grid grid-cols-3 divide-x divide-[#DCE3EC]">
              {panelColumns.map((groups, ci) => (
                <div key={ci} className="p-6">
                  {groups.map((g, gi) => (
                    <div key={g.label} className={cn(gi > 0 && "mt-6 border-t border-[#DCE3EC] pt-5")}>
                      <p className="px-2.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-[#4B5C73]">
                        {g.label}
                      </p>
                      <ul className="mt-2.5 space-y-0.5">
                        {g.links.map((l) => {
                          const active = pathname === l.href;
                          return (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "block rounded-md px-2.5 py-2 transition-colors",
                                  active ? "bg-[#F4F6F9] text-[#0F1F36]" : "hover:bg-[#F4F6F9]",
                                )}
                              >
                                <span className="block text-[0.9rem] font-semibold text-[#0F1F36]">{l.label}</span>
                                {l.description && (
                                  <span className="mt-0.5 block text-[0.78rem] leading-snug text-[#4B5C73]">{l.description}</span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#DCE3EC] bg-[#F4F6F9] px-6 py-3 text-[0.82rem]">
              <p className="text-[#3D4C61]">
                SIA guards from <span className="font-semibold tabular text-[#0F1F36]">{pricing.guard.from}/hr</span>
                <span className="mx-2 text-[#C3CFE0]" aria-hidden="true">
                  ·
                </span>
                NASDU L2 dog teams from <span className="font-semibold tabular text-[#0F1F36]">{pricing.dog.from}/hr</span>
              </p>
              <Link
                href="/services/"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F1F36] transition-colors hover:text-[#B91C1C]"
              >
                All services <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CorporateMobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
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
          id="corporate-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col bg-white text-[#0F1F36] lg:hidden"
        >
          <div
            data-surface="dark"
            className="flex h-9 shrink-0 items-center justify-between bg-[#0F1F36] px-[var(--gutter)] text-[0.72rem] font-medium text-white/85"
          >
            <span>24/7 UK Control Room</span>
            <a href={contact.phone.href} className="font-semibold tabular text-white">
              {contact.phone.display}
            </a>
          </div>
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#DCE3EC] px-[var(--gutter)]">
            <Logo tone="dark" minimal />
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C3CFE0] text-[#0F1F36] transition-colors hover:border-[#0F1F36]"
              aria-label="Close menu"
            >
              <Icon name="close" size={19} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-12 pt-2" data-lenis-prevent>
            <ul className="divide-y divide-[#DCE3EC] border-b border-[#DCE3EC]">
              <li>
                <Link
                  href="/k9-security/"
                  onClick={onClose}
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[1.05rem] font-semibold text-[#0F1F36]"
                >
                  K9 Security
                  <Icon name="arrowRight" size={16} className="text-[#4B5C73]" />
                </Link>
              </li>
              {navigation.map((g) => {
                const isOpen = expanded === g.label;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-[1.05rem] font-semibold text-[#0F1F36]"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded((v) => (v === g.label ? null : g.label))}
                    >
                      {g.label}
                      <Icon
                        name="plus"
                        size={17}
                        className={cn("text-[#4B5C73] transition-transform duration-200", isOpen && "rotate-45 text-[#0F1F36]")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE }}
                          className="overflow-hidden pb-3"
                        >
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-2 text-[0.94rem]",
                                  pathname === l.href ? "font-semibold text-[#0F1F36]" : "text-[#3D4C61]",
                                )}
                              >
                                {l.label}
                                <Icon name="arrowRight" size={14} className="text-[#4B5C73]" />
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <ul className="divide-y divide-[#DCE3EC] border-b border-[#DCE3EC]">
              {[{ label: "All services", href: "/services/" }, ...minimalNavLinks].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-[0.98rem]",
                      pathname === l.href ? "font-semibold text-[#0F1F36]" : "text-[#3D4C61]",
                    )}
                  >
                    {l.label}
                    <Icon name="arrowRight" size={14} className="text-[#4B5C73]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-2.5">
              <Link
                href="/get-a-quote/"
                onClick={onClose}
                className="flex h-11 items-center justify-center rounded-md bg-[#0F1F36] px-5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-[#1B3254]"
              >
                Request quote
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#C3CFE0] bg-[#F4F6F9] px-5 text-[0.9rem] font-semibold tabular text-[#0F1F36] transition-colors hover:border-[#0F1F36]"
              >
                <Icon name="phone" size={15} className="text-[#0F1F36]" />
                24/7 control room · {contact.phone.display}
              </a>
              <div className="flex items-center justify-between pt-2 text-[0.82rem] text-[#3D4C61]">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#0F1F36]">
                  WhatsApp
                </a>
                <a href={`mailto:${contact.email}`} className="hover:text-[#0F1F36]">
                  {contact.email}
                </a>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CorporateHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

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

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive =
    navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

  const navLinkCls = (active: boolean) =>
    cn(
      "relative flex h-10 items-center gap-1 whitespace-nowrap px-2.5 text-[0.88rem] font-semibold transition-colors",
      active
        ? "text-[#0F1F36] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[2px] after:bg-[#B91C1C]"
        : "text-[#3D4C61] hover:text-[#0F1F36]",
    );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-[#0F1F36] px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="sticky top-0 z-50"
        onMouseLeave={() => {
          closeTimer.current = window.setTimeout(() => setPanelOpen(false), 160);
        }}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        {/* Authoritative British Navy utility strip */}
        <div
          data-surface="dark"
          className="hidden h-9 bg-[#0F1F36] text-white/85 md:block"
        >
          <div className="wrap flex h-full items-center justify-between gap-6 text-[0.75rem] font-medium">
            <a
              href={contact.phone.href}
              className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
              <span>24/7 UK Control Room</span>
              <span className="text-white/35" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold tabular text-white">{contact.phone.display}</span>
            </a>
            <div className="flex items-center gap-4 text-[0.74rem]">
              <a
                href={accreditations.sia.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-white"
              >
                SIA Approved Contractor
                <Icon name="arrowUpRight" size={11} />
              </a>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <a
                href={accreditations.nasdu.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-white"
              >
                NASDU {accreditations.nasdu.membership}
                <Icon name="arrowUpRight" size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* Crisp white corporate navigation bar */}
        <div className="h-[72px] border-b border-[#DCE3EC] bg-white/96 backdrop-blur-md">
          <div className="wrap relative flex h-full items-center justify-between gap-6">
            <div className="flex shrink-0 items-center">
              <Logo tone="dark" minimal />
            </div>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 xl:gap-2">
                <li onMouseEnter={() => setPanelOpen(false)}>
                  <Link
                    href="/k9-security/"
                    aria-current={pathname === "/k9-security/" ? "page" : undefined}
                    className={navLinkCls(pathname === "/k9-security/")}
                  >
                    K9 Security
                  </Link>
                </li>
                <li onMouseEnter={() => setPanelOpen(true)}>
                  <button
                    type="button"
                    aria-expanded={panelOpen}
                    aria-controls="corporate-services-panel"
                    onClick={() => setPanelOpen((v) => !v)}
                    className={navLinkCls(servicesActive || panelOpen)}
                  >
                    Services
                    <Icon
                      name="chevronDown"
                      size={13}
                      strokeWidth={2}
                      className={cn("text-[#4B5C73] transition-transform duration-200", panelOpen && "rotate-180 text-[#0F1F36]")}
                    />
                  </button>
                </li>
                {minimalNavLinks.map((l) => {
                  const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                  return (
                    <li key={l.href} onMouseEnter={() => setPanelOpen(false)}>
                      <Link href={l.href} aria-current={active ? "page" : undefined} className={navLinkCls(active)}>
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5">
              <Link
                href="/get-a-quote/"
                className="hidden h-10 items-center justify-center gap-1.5 rounded-md bg-[#0F1F36] px-4.5 text-[0.86rem] font-semibold text-white transition-colors hover:bg-[#1B3254] sm:inline-flex"
              >
                Request quote
                <Icon name="arrowRight" size={14} />
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C3CFE0] bg-[#F4F6F9] text-[#0F1F36] sm:hidden"
                aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
              >
                <Icon name="phone" size={17} />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C3CFE0] bg-white text-[#0F1F36] transition-colors hover:border-[#0F1F36] lg:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="corporate-mobile-menu"
              >
                <Icon name="menu" size={18} />
              </button>
            </div>

            <div className="hidden lg:block">
              <CorporateServicesPanel open={panelOpen} onClose={closePanel} pathname={pathname} />
            </div>
          </div>
        </div>
      </header>
      <CorporateMobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 4: Swiss Architectural Pure-White & Black Grid Header
   ────────────────────────────────────────────────────────────────────────── */

function SwissServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="swiss-services-panel"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.14, ease: EASE } }}
          transition={{ duration: 0.2, ease: EASE }}
          className="absolute inset-x-0 top-full"
        >
          <div className="border-x border-b border-[#0A0A0A]/20 bg-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.14)]">
            <div className="grid grid-cols-3 divide-x divide-[#E2E2E2]">
              {panelColumns.map((groups, ci) => (
                <div key={ci} className="p-6">
                  {groups.map((g, gi) => (
                    <div key={g.label} className={cn(gi > 0 && "mt-6 border-t border-[#E2E2E2] pt-5")}>
                      <p className="px-2 font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#717171]">
                        0{ci + 1}.{gi + 1} / {g.label}
                      </p>
                      <ul className="mt-3 divide-y divide-[#F0F0F0]">
                        {g.links.map((l) => {
                          const active = pathname === l.href;
                          return (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "block border-l-2 px-2.5 py-2 transition-colors",
                                  active
                                    ? "border-[#C81E1E] bg-[#F7F7F7] text-[#0A0A0A]"
                                    : "border-transparent hover:border-[#0A0A0A] hover:bg-[#F7F7F7]",
                                )}
                              >
                                <span className="block text-[0.88rem] font-semibold text-[#0A0A0A]">{l.label}</span>
                                {l.description && (
                                  <span className="mt-0.5 block text-[0.76rem] leading-snug text-[#717171]">{l.description}</span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#E2E2E2] bg-[#F7F7F7] px-6 py-3 font-mono text-[0.74rem]">
              <p className="text-[#4A4A4A]">
                GUARDS FROM <span className="font-semibold tabular text-[#0A0A0A]">{pricing.guard.from}/HR</span>
                <span className="mx-3 text-[#CCCCCC]" aria-hidden="true">
                  |
                </span>
                K9 TEAMS FROM <span className="font-semibold tabular text-[#0A0A0A]">{pricing.dog.from}/HR</span>
              </p>
              <Link
                href="/services/"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors hover:text-[#C81E1E]"
              >
                All services <Icon name="arrowRight" size={13} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SwissMobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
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
          id="swiss-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col bg-white text-[#0A0A0A] lg:hidden"
        >
          <div className="flex h-[68px] shrink-0 items-stretch justify-between border-b border-[#0A0A0A]/15 pl-[var(--gutter)]">
            <div className="flex items-center">
              <Logo tone="dark" minimal />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex w-[68px] items-center justify-center border-l border-[#E2E2E2] text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]"
              aria-label="Close menu"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-12 pt-2" data-lenis-prevent>
            <ul className="divide-y divide-[#E2E2E2] border-b border-[#E2E2E2]">
              <li>
                <Link
                  href="/k9-security/"
                  onClick={onClose}
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[1.05rem] font-semibold text-[#0A0A0A]"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.7rem] text-[#717171]">00</span>
                    K9 Security
                  </span>
                  <Icon name="arrowRight" size={16} className="text-[#0A0A0A]" />
                </Link>
              </li>
              {navigation.map((g, gi) => {
                const isOpen = expanded === g.label;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-[1.05rem] font-semibold text-[#0A0A0A]"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded((v) => (v === g.label ? null : g.label))}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[0.7rem] text-[#717171]">0{gi + 1}</span>
                        {g.label}
                      </span>
                      <Icon
                        name="plus"
                        size={17}
                        className={cn("text-[#717171] transition-transform duration-200", isOpen && "rotate-45 text-[#C81E1E]")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="overflow-hidden pb-3 pl-7"
                        >
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-2 text-[0.94rem]",
                                  pathname === l.href ? "font-semibold text-[#0A0A0A]" : "text-[#4A4A4A]",
                                )}
                              >
                                {l.label}
                                <Icon name="arrowRight" size={14} className="text-[#717171]" />
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <ul className="divide-y divide-[#E2E2E2] border-b border-[#E2E2E2]">
              {[{ label: "All services", href: "/services/" }, ...minimalNavLinks].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-[0.98rem]",
                      pathname === l.href ? "font-semibold text-[#0A0A0A]" : "text-[#4A4A4A]",
                    )}
                  >
                    {l.label}
                    <Icon name="arrowRight" size={14} className="text-[#717171]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-2.5">
              <Link
                href="/get-a-quote/"
                onClick={onClose}
                className="flex h-12 items-center justify-center gap-2 rounded-none bg-[#0A0A0A] px-5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#262626]"
              >
                Get a quote
                <Icon name="arrowRight" size={15} />
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-12 items-center justify-center gap-2 rounded-none border border-[#0A0A0A] bg-white px-5 font-mono text-[0.86rem] font-medium tabular text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7]"
              >
                <Icon name="phone" size={15} />
                24/7 · {contact.phone.display}
              </a>
              <div className="flex items-center justify-between pt-2 font-mono text-[0.76rem] text-[#4A4A4A]">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#0A0A0A]">
                  WHATSAPP
                </a>
                <a href={`mailto:${contact.email}`} className="hover:text-[#0A0A0A]">
                  {contact.email}
                </a>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SwissHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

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

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive =
    navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

  const navLinkCls = (active: boolean) =>
    cn(
      "relative flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[0.82rem] font-semibold tracking-[0.015em] transition-colors xl:px-3.5",
      active
        ? "text-[#0A0A0A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#C81E1E]"
        : "text-[#4A4A4A] hover:text-[#0A0A0A]",
    );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-none bg-[#0A0A0A] px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 h-[68px] border-b border-[#0A0A0A]/15 bg-white/95 backdrop-blur-md"
        onMouseLeave={() => {
          closeTimer.current = window.setTimeout(() => setPanelOpen(false), 160);
        }}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        <div className="wrap relative flex h-full items-stretch justify-between">
          {/* Logo cell */}
          <div className="flex shrink-0 items-center pr-5 lg:pr-6">
            <Logo tone="dark" minimal />
          </div>

          {/* Center nav cell with Swiss vertical hairlines */}
          <nav
            aria-label="Main"
            className="hidden flex-1 items-stretch justify-center border-l border-[#E2E2E2] px-2 lg:flex"
          >
            <ul className="flex h-full items-stretch">
              <li className="flex items-stretch" onMouseEnter={() => setPanelOpen(false)}>
                <Link
                  href="/k9-security/"
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className={navLinkCls(pathname === "/k9-security/")}
                >
                  K9 Security
                </Link>
              </li>
              <li className="flex items-stretch" onMouseEnter={() => setPanelOpen(true)}>
                <button
                  type="button"
                  aria-expanded={panelOpen}
                  aria-controls="swiss-services-panel"
                  onClick={() => setPanelOpen((v) => !v)}
                  className={navLinkCls(servicesActive || panelOpen)}
                >
                  Services
                  <Icon
                    name="chevronDown"
                    size={13}
                    strokeWidth={2}
                    className={cn("text-[#717171] transition-transform duration-200", panelOpen && "rotate-180 text-[#0A0A0A]")}
                  />
                </button>
              </li>
              {minimalNavLinks.map((l) => {
                const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                return (
                  <li key={l.href} className="flex items-stretch" onMouseEnter={() => setPanelOpen(false)}>
                    <Link href={l.href} aria-current={active ? "page" : undefined} className={navLinkCls(active)}>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right hairline-separated phone & stark black quote cell */}
          <div className="flex shrink-0 items-stretch">
            <a
              href={contact.phone.href}
              className="hidden items-center border-l border-[#E2E2E2] px-4 font-mono text-[0.8rem] font-medium tabular text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7] xl:inline-flex"
            >
              {contact.phone.display}
            </a>
            <Link
              href="/get-a-quote/"
              className="hidden items-center justify-center gap-2 rounded-none border-l border-[#0A0A0A] bg-[#0A0A0A] px-5 text-[0.84rem] font-semibold text-white transition-colors hover:bg-[#262626] sm:inline-flex xl:px-6"
            >
              Get a quote
              <Icon name="arrowRight" size={14} />
            </Link>
            <a
              href={contact.phone.href}
              className="flex w-14 items-center justify-center border-l border-[#E2E2E2] text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7] sm:hidden"
              aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
            >
              <Icon name="phone" size={17} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex w-14 items-center justify-center border-l border-[#E2E2E2] text-[#0A0A0A] transition-colors hover:bg-[#F7F7F7] lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="swiss-mobile-menu"
            >
              <Icon name="menu" size={18} />
            </button>
          </div>

          <div className="hidden lg:block">
            <SwissServicesPanel open={panelOpen} onClose={closePanel} pathname={pathname} />
          </div>
        </div>
      </header>
      <SwissMobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Theme 5: Heritage Deep Pine & Warm Stone Header
   ────────────────────────────────────────────────────────────────────────── */

function HeritageServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="heritage-services-panel"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.16, ease: EASE } }}
          transition={{ duration: 0.24, ease: EASE }}
          className="absolute inset-x-0 top-full pt-2.5"
        >
          <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-[#E0DDD4] bg-[#FCFBFA] shadow-[0_14px_38px_-12px_rgba(22,36,32,0.12)]">
            <div className="grid grid-cols-3 divide-x divide-[#E0DDD4]">
              {panelColumns.map((groups, ci) => (
                <div key={ci} className="p-6">
                  {groups.map((g, gi) => (
                    <div key={g.label} className={cn(gi > 0 && "mt-6 border-t border-[#E0DDD4] pt-5")}>
                      <p className="px-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.11em] text-[#755A32]">
                        {g.label}
                      </p>
                      <ul className="mt-2.5 space-y-0.5">
                        {g.links.map((l) => {
                          const active = pathname === l.href;
                          return (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "block rounded-md px-2.5 py-2 transition-colors",
                                  active ? "bg-[#ECE9E0] text-[#1A1E1D]" : "hover:bg-[#F5F3EE]",
                                )}
                              >
                                <span className="block text-[0.9rem] font-medium text-[#1A1E1D]">{l.label}</span>
                                {l.description && (
                                  <span className="mt-0.5 block text-[0.78rem] leading-snug text-[#4E5754]">{l.description}</span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#E0DDD4] bg-[#F5F3EE] px-6 py-3 text-[0.82rem]">
              <p className="text-[#4A524F]">
                Guards from <span className="font-medium tabular text-[#1A1E1D]">{pricing.guard.from}/hr</span>
                <span className="mx-2 text-[#CCC7BA]" aria-hidden="true">
                  ·
                </span>
                Patrol dog teams from <span className="font-medium tabular text-[#1A1E1D]">{pricing.dog.from}/hr</span>
              </p>
              <Link
                href="/services/"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-medium text-[#162420] transition-colors hover:text-[#755A32]"
              >
                All services <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function HeritageMobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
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
          id="heritage-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col bg-[#F5F3EE] text-[#1A1E1D] lg:hidden"
        >
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#E0DDD4] px-[var(--gutter)]">
            <Logo tone="dark" minimal />
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CCC7BA] bg-[#FCFBFA] text-[#1A1E1D] transition-colors hover:border-[#162420]"
              aria-label="Close menu"
            >
              <Icon name="close" size={19} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-12 pt-2" data-lenis-prevent>
            <ul className="divide-y divide-[#E0DDD4] border-b border-[#E0DDD4]">
              <li>
                <Link
                  href="/k9-security/"
                  onClick={onClose}
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[1.1rem] font-medium text-[#1A1E1D]"
                >
                  K9 Security
                  <Icon name="arrowRight" size={16} className="text-[#755A32]" />
                </Link>
              </li>
              {navigation.map((g) => {
                const isOpen = expanded === g.label;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-[1.1rem] font-medium text-[#1A1E1D]"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded((v) => (v === g.label ? null : g.label))}
                    >
                      {g.label}
                      <Icon
                        name="plus"
                        size={17}
                        className={cn("text-[#755A32] transition-transform duration-200", isOpen && "rotate-45 text-[#162420]")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="overflow-hidden pb-3"
                        >
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={onClose}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-2 text-[0.95rem]",
                                  pathname === l.href ? "font-medium text-[#1A1E1D]" : "text-[#4A524F]",
                                )}
                              >
                                {l.label}
                                <Icon name="arrowRight" size={14} className="text-[#755A32]" />
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <ul className="divide-y divide-[#E0DDD4] border-b border-[#E0DDD4]">
              {[{ label: "All services", href: "/services/" }, ...minimalNavLinks].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-[1rem]",
                      pathname === l.href ? "font-medium text-[#1A1E1D]" : "text-[#4A524F]",
                    )}
                  >
                    {l.label}
                    <Icon name="arrowRight" size={14} className="text-[#755A32]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-2.5">
              <Link
                href="/get-a-quote/"
                onClick={onClose}
                className="flex h-11 items-center justify-center rounded-md bg-[#162420] px-5 text-[0.92rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630]"
              >
                Get a quote
              </Link>
              <a
                href={contact.phone.href}
                className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#CCC7BA] bg-[#FCFBFA] px-5 text-[0.9rem] font-medium tabular text-[#1A1E1D] transition-colors hover:border-[#162420]"
              >
                <Icon name="phone" size={15} className="text-[#755A32]" />
                24/7 control room · {contact.phone.display}
              </a>
              <div className="flex items-center justify-between pt-2 text-[0.82rem] text-[#4A524F]">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline decoration-[#9A7B4F]/60 underline-offset-4 hover:text-[#1A1E1D]">
                  WhatsApp
                </a>
                <a href={`mailto:${contact.email}`} className="hover:text-[#1A1E1D]">
                  {contact.email}
                </a>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function HeritageHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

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

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  const servicesActive =
    navigation.some((g) => g.links.some((l) => l.href === pathname && l.href !== "/k9-security/")) || pathname === "/services/";

  const navLinkCls = (active: boolean) =>
    cn(
      "relative flex h-10 items-center gap-1 whitespace-nowrap px-2.5 text-[0.88rem] font-medium transition-colors",
      active
        ? "text-[#1A1E1D] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[1.5px] after:bg-[#9A7B4F]"
        : "text-[#4A524F] hover:text-[#1A1E1D]",
    );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-[#162420] px-4 py-2 text-sm font-medium text-[#FCFBFA] transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 h-[76px] border-b border-[#E0DDD4] bg-[#F5F3EE]/95 backdrop-blur-md"
        onMouseLeave={() => {
          closeTimer.current = window.setTimeout(() => setPanelOpen(false), 160);
        }}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        <div className="wrap relative flex h-full items-center justify-between gap-6">
          <div className="flex shrink-0 items-center">
            <Logo tone="dark" minimal />
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1.5 xl:gap-3">
              <li onMouseEnter={() => setPanelOpen(false)}>
                <Link
                  href="/k9-security/"
                  aria-current={pathname === "/k9-security/" ? "page" : undefined}
                  className={navLinkCls(pathname === "/k9-security/")}
                >
                  K9 Security
                </Link>
              </li>
              <li onMouseEnter={() => setPanelOpen(true)}>
                <button
                  type="button"
                  aria-expanded={panelOpen}
                  aria-controls="heritage-services-panel"
                  onClick={() => setPanelOpen((v) => !v)}
                  className={navLinkCls(servicesActive || panelOpen)}
                >
                  Services
                  <Icon
                    name="chevronDown"
                    size={13}
                    strokeWidth={1.8}
                    className={cn("text-[#4E5754] transition-transform duration-200", panelOpen && "rotate-180 text-[#755A32]")}
                  />
                </button>
              </li>
              {minimalNavLinks.map((l) => {
                const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                return (
                  <li key={l.href} onMouseEnter={() => setPanelOpen(false)}>
                    <Link href={l.href} aria-current={active ? "page" : undefined} className={navLinkCls(active)}>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 xl:gap-5">
            <a
              href={contact.phone.href}
              className="hidden items-center gap-1.5 whitespace-nowrap text-[0.86rem] font-medium tabular text-[#4A524F] transition-colors hover:text-[#1A1E1D] lg:inline-flex"
            >
              {contact.phone.display}
            </a>
            <Link
              href="/get-a-quote/"
              className="hidden h-9 items-center justify-center rounded-md bg-[#162420] px-4.5 py-2 text-[0.86rem] font-medium text-[#FCFBFA] transition-colors hover:bg-[#213630] sm:inline-flex"
            >
              Get a quote
            </Link>
            <a
              href={contact.phone.href}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CCC7BA] bg-[#FCFBFA] text-[#1A1E1D] sm:hidden"
              aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
            >
              <Icon name="phone" size={17} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CCC7BA] bg-[#FCFBFA] text-[#1A1E1D] transition-colors hover:border-[#162420] lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="heritage-mobile-menu"
            >
              <Icon name="menu" size={18} />
            </button>
          </div>

          <div className="hidden lg:block">
            <HeritageServicesPanel open={panelOpen} onClose={closePanel} pathname={pathname} />
          </div>
        </div>
      </header>
      <HeritageMobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

export function Header() {
  const { theme } = useSiteTheme();
  switch (theme) {
    case "2":
      return <MinimalHeader />;
    case "3":
      return <CorporateHeader />;
    case "4":
      return <SwissHeader />;
    case "5":
      return <HeritageHeader />;
    default:
      return <ClassicHeader />;
  }
}
