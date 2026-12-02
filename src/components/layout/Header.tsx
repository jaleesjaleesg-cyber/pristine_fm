"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { contact, pricing, threatLevel, accreditations, whatsappLink } from "@/content/site";
import { navigation, primaryLinks, type NavGroup } from "@/content/services";
import { photos } from "@/content/media";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { getLenis } from "@/components/providers/Providers";

const EASE = [0.16, 1, 0.3, 1] as const;

function TopBar() {
  return (
    <div className="hidden h-[var(--topbar-h)] border-b border-line bg-ink/80 text-[0.8rem] text-muted md:block">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a href={contact.phone.href} className="flex items-center gap-2 transition-colors hover:text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-signal" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span>24/7 UK Control Room</span>
            <strong className="font-semibold text-white tabular">{contact.phone.display}</strong>
          </a>
          <Link href={pricing.guard.href} className="hidden transition-colors hover:text-white lg:inline">
            Security guards from <strong className="font-semibold text-white">{pricing.guard.from}/hr</strong>
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={accreditations.sia.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Icon name="shield" size={14} />
            SIA Approved Contractor
          </a>
          <a
            href={threatLevel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Icon name="alert" size={14} className="text-signal" />
            UK Threat Level: <strong className="font-semibold uppercase tracking-wide text-white">{threatLevel.level}</strong>
          </a>
        </div>
      </div>
    </div>
  );
}

function Dropdown({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const active = group.links.some((l) => pathname === l.href);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const isDogs = group.label === "Dog Security";

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = window.setTimeout(() => setOpen(false), 140);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-10 items-center gap-1 whitespace-nowrap rounded-md px-3 text-[0.92rem] font-medium transition-colors",
          active || open ? "text-white" : "text-muted hover:text-white",
        )}
      >
        {group.label}
        <Icon name="chevronDown" size={16} className={cn("transition-transform duration-300", open && "rotate-180")} />
        {active && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-signal" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: 10, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ transformPerspective: 900, transformOrigin: "top center" }}
            className={cn(
              "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3",
              isDogs ? "w-[640px]" : "w-[360px]",
            )}
          >
            <div className="overflow-hidden rounded-xl border border-line-strong bg-night-2/95 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl">
              <div className={cn("grid", isDogs && "grid-cols-[1fr_220px]")}>
                <ul className="p-2">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => {
                          setOpen(false);
                          onNavigate();
                        }}
                        className={cn(
                          "group/link flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/[0.05]",
                          pathname === l.href && "bg-white/[0.04]",
                        )}
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-signal opacity-0 transition-opacity group-hover/link:opacity-100" />
                        <span>
                          <span className="block font-semibold text-white">{l.label}</span>
                          {l.description && <span className="block text-sm text-faint">{l.description}</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {isDogs && (
                  <Link
                    href="/get-a-quote/"
                    onClick={() => setOpen(false)}
                    className="group/feat relative block overflow-hidden border-l border-line"
                  >
                    <Image
                      src={photos.handlerNight.src}
                      alt=""
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover/feat:scale-105"
                      style={{ objectPosition: photos.handlerNight.focus }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    <span className="absolute inset-x-4 bottom-4">
                      <span className="font-label text-steel-light">Dog teams from</span>
                      <span className="mt-1 block font-display text-2xl text-white">{pricing.dog.from}/hr</span>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-white">
                        Get a quote <Icon name="arrowRight" size={16} />
                      </span>
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>("Dog Security");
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
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink xl:hidden"
        >
          <div className="flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)]">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-white"
              aria-label="Close menu"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-8" data-lenis-prevent>
            <ul className="divide-y divide-line border-y border-line">
              {navigation.map((g, gi) => (
                <motion.li
                  key={g.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + gi * 0.05, duration: 0.5, ease: EASE }}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left font-display text-2xl text-white"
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
                              className={cn(
                                "flex items-center justify-between py-2.5 pl-1 text-[1.05rem]",
                                pathname === l.href ? "text-white" : "text-muted",
                              )}
                            >
                              {l.label}
                              <Icon name="arrowRight" size={18} className="text-faint" />
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
              {[{ label: "Services", href: "/services/" }, ...primaryLinks].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.05, duration: 0.5, ease: EASE }}
                >
                  <Link href={l.href} onClick={onClose} className="block py-4 font-display text-2xl text-white">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <ButtonLink href="/get-a-quote/" size="lg" arrow onClick={onClose}>
                Get a quote
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href={contact.phone.href} variant="outline" icon="phone">
                  Call 24/7
                </ButtonLink>
                <ButtonLink href={whatsappLink()} variant="whatsapp" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-faint">
                24/7 UK control room · <a className="text-white" href={contact.phone.href}>{contact.phone.display}</a>
                <br />
                <a className="text-muted" href={`mailto:${contact.email}`}>{contact.email}</a>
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
  const pathname = usePathname();
  const lastY = useRef(0);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const goingDown = y > lastY.current;
      if (Math.abs(y - lastY.current) > 6) setHidden(goingDown && y > 480);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-signal px-4 py-2.5 font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <TopBar />
        <div
          className={cn(
            "border-b transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled
              ? "border-line bg-night/80 backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-gradient-to-b from-ink/70 to-transparent",
          )}
        >
          <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
            <Logo />
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {navigation.map((g) => (
                  <Dropdown key={g.label} group={g} onNavigate={() => {}} />
                ))}
                {primaryLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={cn(
                        "relative flex h-10 items-center whitespace-nowrap rounded-md px-3 text-[0.92rem] font-medium transition-colors",
                        pathname === l.href || (l.href === "/blogs/" && pathname.startsWith("/blogs"))
                          ? "text-white"
                          : "text-muted hover:text-white",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <ButtonLink
                href={contact.phone.href}
                variant="ghost"
                size="sm"
                icon="phone"
                className="max-2xl:hidden"
              >
                Call 24/7
              </ButtonLink>
              <ButtonLink href="/get-a-quote/" size="sm" arrow className="max-sm:hidden">
                Get a quote
              </ButtonLink>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-white xl:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Icon name="menu" size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
