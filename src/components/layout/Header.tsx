"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { contact, pricing, threatLevel, accreditations, whatsappLink } from "@/content/site";
import { navigation, primaryLinks } from "@/content/services";
import { photos } from "@/content/media";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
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

/** Full-width services panel. One menu for every service, grouped by discipline. */
function ServicesPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="services-panel"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35, ease: SWEEP } }}
          transition={{ duration: 0.55, ease: SWEEP }}
          className="absolute inset-x-0 top-full border-b border-line-strong bg-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]"
        >
          <div className="wrap grid grid-cols-12 gap-10 py-10">
            <div className="col-span-9 grid grid-cols-4 gap-8">
              {navigation.map((g, gi) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.12 + gi * 0.05 }}
                >
                  <p className="flex items-center gap-2.5 border-b border-line pb-3 font-label text-faint">
                    <span className="h-px w-4 bg-signal" aria-hidden="true" />
                    {g.label}
                  </p>
                  <ul className="mt-3">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={onClose}
                          aria-current={pathname === l.href ? "page" : undefined}
                          className="group/link block py-2.5"
                        >
                          <span
                            className={cn(
                              "flex items-center gap-2 font-semibold transition-colors",
                              pathname === l.href ? "text-white" : "text-text group-hover/link:text-white",
                            )}
                          >
                            {l.label}
                            <Icon
                              name="arrowRight"
                              size={14}
                              className="-translate-x-1 text-signal opacity-0 transition-all duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                            />
                          </span>
                          {l.description && <span className="mt-0.5 block text-sm leading-snug text-faint">{l.description}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <Link
              href="/get-a-quote/"
              onClick={onClose}
              className="group relative col-span-3 block min-h-[260px] overflow-hidden bg-night-2"
            >
              <Image
                src={photos.handlerNight.src}
                alt=""
                fill
                sizes="320px"
                className="photo-grade object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                style={{ objectPosition: photos.handlerNight.focus }}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <span className="absolute inset-x-5 bottom-5">
                <span className="font-label text-muted">Free site risk assessment</span>
                <span className="mt-2 block font-display text-3xl text-white">Quote within 48 hours</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  Get a quote <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </div>
          <div className="border-t border-line">
            <div className="wrap flex items-center justify-between py-4 font-label text-faint">
              <Link href="/services/" onClick={onClose} className="flex items-center gap-2 text-muted hover:text-white">
                View all services <Icon name="arrowRight" size={13} />
              </Link>
              <span>
                Guards from <span className="text-white">{pricing.guard.from}/hr</span> · Dog teams from{" "}
                <span className="text-white">{pricing.dog.from}/hr</span>
              </span>
            </div>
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
              className="flex h-11 w-11 items-center justify-center border border-line-strong text-white"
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
  const solid = scrolled || panelOpen;

  const linkCls = (active: boolean) =>
    cn(
      "relative flex h-10 items-center gap-1.5 whitespace-nowrap px-3.5 text-[0.9rem] font-medium transition-colors",
      active ? "text-white" : "text-muted hover:text-white",
    );
  const activeBar = <span className="absolute inset-x-3.5 bottom-0 h-px bg-signal" aria-hidden="true" />;

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 bg-signal px-4 py-2.5 font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <TopBar />
        <div
          className={cn(
            "relative border-b transition-[background-color,border-color] duration-500",
            solid ? "border-line bg-ink/95 backdrop-blur-md" : "border-transparent bg-gradient-to-b from-ink/80 to-transparent",
          )}
          onMouseLeave={() => {
            closeTimer.current = window.setTimeout(() => setPanelOpen(false), 180);
          }}
          onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        >
          <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
            <Logo />
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center">
                <li>
                  <Link href="/k9-security/" className={linkCls(pathname === "/k9-security/")}>
                    K9 Security
                    {pathname === "/k9-security/" && activeBar}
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
                    <Icon name="chevronDown" size={15} className={cn("transition-transform duration-300", panelOpen && "rotate-180")} />
                    {servicesActive && activeBar}
                  </button>
                </li>
                {primaryLinks.map((l) => {
                  const active = pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"));
                  return (
                    <li key={l.href} onMouseEnter={() => setPanelOpen(false)}>
                      <Link href={l.href} className={linkCls(active)}>
                        {l.label}
                        {active && activeBar}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href={contact.phone.href}
                className="mr-2 hidden items-center gap-2.5 text-white transition-colors hover:text-signal-hover 2xl:flex"
              >
                <Icon name="phone" size={16} className="text-signal" />
                <span className="font-display text-[1.35rem] tabular leading-none">{contact.phone.display}</span>
              </a>
              <ButtonLink href="/get-a-quote/" size="sm" arrow className="max-sm:hidden">
                Get a quote
              </ButtonLink>
              <a
                href={contact.phone.href}
                className="flex h-11 w-11 items-center justify-center border border-line-strong text-white sm:hidden"
                aria-label={`Call the 24/7 control room on ${contact.phone.display}`}
              >
                <Icon name="phone" size={19} />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center border border-line-strong text-white xl:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Icon name="menu" size={22} />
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
