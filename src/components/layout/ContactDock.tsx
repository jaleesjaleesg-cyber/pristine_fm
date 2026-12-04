"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, contact, whatsappLink } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useSiteTheme, type ThemeId } from "@/components/theme/ThemeProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

/** One-tap starters: each opens WhatsApp with the message already typed. */
const starters = [
  { label: "Quote for a dog patrol", message: "Hello Pristine FM, I would like a quote for a security dog patrol." },
  { label: "Hire a security guard", message: "Hello Pristine FM, I would like to hire a security guard for my site." },
  { label: "Christmas shutdown cover", message: "Hello Pristine FM, I need security cover while my site is shut over Christmas." },
  { label: "Something else", message: contact.whatsapp.defaultMessage },
];

function ClassicChatPanel({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="whatsapp-chat"
      role="dialog"
      aria-label="Chat with Pristine FM on WhatsApp"
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.18 } }}
      transition={{ duration: 0.35, ease: EASE }}
      className="absolute bottom-[calc(100%+12px)] right-0 w-[352px] origin-bottom-right overflow-hidden rounded-[22px] border border-line-strong bg-night-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.85)]"
    >
      <div className="relative flex items-center gap-3 border-b border-line bg-ink px-5 py-4">
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-night-2">
          <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-6 w-auto" sizes="24px" />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-whatsapp" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[0.94rem] font-semibold text-white">{company.name} control room</span>
          <span className="mt-0.5 block text-[0.76rem] text-muted">Open 24/7</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-white"
        >
          <Icon name="close" size={17} />
        </button>
      </div>

      <div className="space-y-4 px-5 py-5">
        <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-surface px-4 py-3 text-[0.88rem] leading-relaxed text-text">
          Hello. Tell us about your site and when you need cover, and we will come back with a tailored quote.
        </div>

        <div>
          <p className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.1em] text-faint">Start with</p>
          <ul className="flex flex-wrap gap-2">
            {starters.map((s) => (
              <li key={s.label}>
                <a
                  href={whatsappLink(s.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full border border-line-strong px-3.5 py-1.5 text-[0.8rem] font-medium text-white transition-colors hover:border-whatsapp/60 hover:bg-whatsapp/10"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line px-5 py-4">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp text-[0.9rem] font-semibold text-[#06210f] transition-opacity hover:opacity-95"
        >
          <Icon name="whatsapp" size={18} />
          Start chat on WhatsApp
        </a>
        <a
          href={contact.phone.href}
          className="mt-3 flex items-center justify-center gap-2 text-[0.84rem] text-muted transition-colors hover:text-white"
        >
          <Icon name="phone" size={14} />
          or call free on <span className="font-semibold tabular text-white">{contact.phone.display}</span>
        </a>
      </div>
    </motion.div>
  );
}

function LightChatPanel({ theme, onClose }: { theme: ThemeId; onClose: () => void }) {
  const isSwiss = theme === "4";
  const isCorporate = theme === "3";
  const isHeritage = theme === "5";

  return (
    <motion.div
      id="whatsapp-chat"
      role="dialog"
      aria-label="Chat with Pristine FM on WhatsApp"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8, transition: { duration: 0.16 } }}
      transition={{ duration: 0.25, ease: EASE }}
      className={cn(
        "absolute bottom-[calc(100%+10px)] right-0 w-[348px] origin-bottom-right overflow-hidden border bg-[var(--t-surface)] text-[var(--t-ink)]",
        isSwiss
          ? "rounded-[2px] border-[#0A0A0A]/25 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.14)]"
          : isCorporate
            ? "rounded-lg border-[#C3CFE0] border-t-2 border-t-[#0F1F36] shadow-[0_14px_38px_-12px_rgba(15,31,54,0.16)]"
            : "rounded-xl border-[var(--t-border)] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.12)]",
      )}
    >
      <div className="flex items-center gap-3 border-b border-[var(--t-border)] px-5 py-4">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--t-border)] bg-[var(--t-bg)]",
            isSwiss ? "rounded-[2px]" : "rounded-full",
          )}
        >
          <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-5 w-auto" sizes="20px" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[0.9rem] font-semibold text-[var(--t-ink)]">{company.name} control room</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[0.74rem] text-[var(--t-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#15803d]" aria-hidden="true" />
            WhatsApp · Open 24/7
          </span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className={cn(
            "flex h-8 w-8 items-center justify-center text-[var(--t-faint)] transition-colors hover:bg-[var(--t-subtle)] hover:text-[var(--t-ink)]",
            isSwiss ? "rounded-[2px]" : "rounded-md",
          )}
        >
          <Icon name="close" size={16} />
        </button>
      </div>

      <div className="space-y-4 px-5 py-4">
        <div
          className={cn(
            "border border-[var(--t-border)] bg-[var(--t-bg)] px-4 py-3 text-[0.86rem] leading-relaxed text-[var(--t-ink)]",
            isSwiss ? "rounded-[2px]" : "rounded-lg",
          )}
        >
          Hello. Tell us about your site and when you need cover, and we will come back with a tailored quote.
        </div>

        <div>
          <p
            className={cn(
              "mb-2 font-mono text-[0.66rem] uppercase tracking-[0.1em]",
              isHeritage ? "text-[#755A32]" : "text-[var(--t-faint)]",
            )}
          >
            Quick enquiry
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {starters.map((s) => (
              <li key={s.label}>
                <a
                  href={whatsappLink(s.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "block border border-[var(--t-border)] bg-[var(--t-surface)] px-3 py-1.5 text-[0.78rem] font-medium text-[var(--t-ink)] transition-colors hover:border-[var(--t-ink)] hover:bg-[var(--t-bg)]",
                    isSwiss ? "rounded-[2px]" : "rounded-md",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--t-border)] bg-[var(--t-subtle)] px-5 py-4">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex h-10 items-center justify-center gap-2 bg-[var(--t-cta)] text-[0.86rem] font-medium text-[var(--t-cta-text)] transition-colors hover:bg-[var(--t-cta-hover)]",
            isSwiss ? "rounded-[2px]" : "rounded-md",
          )}
        >
          <Icon name="whatsapp" size={16} />
          Start chat on WhatsApp
        </a>
        <a
          href={contact.phone.href}
          className="mt-2.5 flex items-center justify-center gap-1.5 text-[0.8rem] text-[var(--t-muted)] transition-colors hover:text-[var(--t-ink)]"
        >
          or call free on <span className="font-semibold tabular text-[var(--t-ink)]">{contact.phone.display}</span>
        </a>
      </div>
    </motion.div>
  );
}

/**
 * Mobile: a floating bottom bar with Call / WhatsApp / Quote.
 * Desktop: a WhatsApp launcher that appears after the hero and opens a small chat card.
 */
export function ContactDock() {
  const { theme, isLight } = useSiteTheme();
  const isSwiss = theme === "4";
  const isCorporate = theme === "3";
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 520));
  const onQuotePage = pathname === "/get-a-quote/";
  const shown = visible || open;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  return (
    <>
      {/* Mobile quick-contact bar */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 lg:hidden"
      >
        {isLight ? (
          <ul
            className={cn(
              "grid grid-cols-[1fr_1fr_1.25fr] items-center gap-1 border bg-[var(--t-surface)]/95 p-1.5 backdrop-blur-md",
              isSwiss
                ? "rounded-[2px] border-[#0A0A0A]/25 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.12)]"
                : isCorporate
                  ? "rounded-lg border-[#C3CFE0] shadow-[0_8px_24px_-6px_rgba(15,31,54,0.14)]"
                  : "rounded-xl border-[var(--t-border-strong)] shadow-[0_6px_24px_-6px_rgba(0,0,0,0.1)]",
            )}
          >
            <li>
              <a
                href={contact.phone.href}
                className={cn(
                  "flex h-11 items-center justify-center gap-1.5 text-[0.82rem] font-medium text-[var(--t-ink)] active:bg-[var(--t-subtle)]",
                  isSwiss ? "rounded-[2px]" : "rounded-lg",
                )}
              >
                <Icon name="phone" size={16} className="text-[var(--t-muted)]" />
                Call
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-11 items-center justify-center gap-1.5 text-[0.82rem] font-medium text-[var(--t-ink)] active:bg-[var(--t-subtle)]",
                  isSwiss ? "rounded-[2px]" : "rounded-lg",
                )}
              >
                <Icon name="whatsapp" size={16} className="text-[#15803d]" />
                WhatsApp
              </a>
            </li>
            <li>
              <Link
                href={onQuotePage ? "#quote-form" : "/get-a-quote/"}
                className={cn(
                  "flex h-11 items-center justify-center gap-1.5 bg-[var(--t-cta)] text-[0.82rem] font-medium text-[var(--t-cta-text)] active:bg-[var(--t-cta-hover)]",
                  isSwiss ? "rounded-[2px]" : "rounded-lg",
                )}
              >
                Get a quote
                <Icon name="arrowRight" size={14} />
              </Link>
            </li>
          </ul>
        ) : (
          <ul className="grid grid-cols-[1fr_1fr_1.25fr] items-center gap-1 rounded-full border border-line-strong bg-ink/92 p-1.5 shadow-[0_14px_36px_-12px_rgb(0_0_0/0.75)] backdrop-blur-xl">
            <li>
              <a href={contact.phone.href} className="flex h-12 items-center justify-center gap-2 rounded-full text-[0.82rem] font-semibold text-white active:bg-white/10">
                <Icon name="phone" size={18} />
                Call
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full text-[0.82rem] font-semibold text-white active:bg-white/10"
              >
                <Icon name="whatsapp" size={18} className="text-whatsapp" />
                WhatsApp
              </a>
            </li>
            <li>
              <Link
                href={onQuotePage ? "#quote-form" : "/get-a-quote/"}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-cta text-[0.82rem] font-semibold text-white active:bg-cta-hover"
              >
                Get a quote
                <Icon name="arrowRight" size={16} />
              </Link>
            </li>
          </ul>
        )}
      </nav>

      {/* Desktop WhatsApp launcher + chat card */}
      <motion.div
        ref={root}
        initial={false}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 12, pointerEvents: shown ? "auto" : "none" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="fixed bottom-6 right-6 z-40 hidden lg:block"
      >
        <AnimatePresence>
          {open && (isLight ? <LightChatPanel theme={theme} onClose={() => setOpen(false)} /> : <ClassicChatPanel onClose={() => setOpen(false)} />)}
        </AnimatePresence>

        {isLight ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="whatsapp-chat"
            aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center gap-2.5 border bg-[var(--t-surface)] px-4 text-[0.84rem] font-medium text-[var(--t-ink)] transition-colors hover:border-[var(--t-ink)]",
              isSwiss
                ? "rounded-[2px] border-[#0A0A0A]/25 shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                : isCorporate
                  ? "rounded-lg border-[#C3CFE0] shadow-[0_4px_14px_rgba(15,31,54,0.1)]"
                  : "rounded-full border-[var(--t-border-strong)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]",
            )}
          >
            {open ? (
              <>
                <Icon name="close" size={15} className="text-[var(--t-muted)]" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Icon name="whatsapp" size={17} className="text-[#15803d]" />
                <span>WhatsApp · 24/7</span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="whatsapp-chat"
            aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
            className="group relative ml-auto flex h-14 cursor-pointer items-center rounded-full border border-line-strong bg-night-2/95 pl-4 pr-4 text-white shadow-[0_12px_32px_-12px_rgb(0_0_0/0.75)] backdrop-blur-md transition-colors hover:border-whatsapp/60"
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <Icon
                name="whatsapp"
                size={22}
                className={cn(
                  "absolute text-whatsapp transition-all duration-300",
                  open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
                )}
              />
              <Icon
                name="close"
                size={20}
                strokeWidth={2}
                className={cn(
                  "absolute text-white transition-all duration-300",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0",
                )}
              />
            </span>
            <span className="ml-2.5 whitespace-nowrap text-[0.88rem] font-semibold">
              {open ? "Close" : "WhatsApp · 24/7"}
            </span>
          </button>
        )}
      </motion.div>
    </>
  );
}
