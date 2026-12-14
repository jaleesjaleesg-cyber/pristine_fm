"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, contact, whatsappLink } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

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

/**
 * Mobile: a floating bottom bar with Call / WhatsApp / Quote.
 * Desktop: a WhatsApp launcher that appears after the hero and opens a small chat card.
 */
export function ContactDock() {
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
        <ul className="grid grid-cols-[1fr_1fr_1.25fr] items-center gap-1 rounded-full border border-line-strong bg-ink/92 p-1.5 shadow-[0_14px_36px_-12px_rgb(0_0_0/0.75)] backdrop-blur-xl">
            <li>
              <a href={contact.phone.href} className="flex h-12 items-center justify-center gap-1.5 rounded-full text-[0.82rem] max-[374px]:text-[0.78rem] min-[375px]:gap-2 font-semibold text-white active:bg-white/10">
                <Icon name="phone" size={18} />
                Call
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-1.5 rounded-full text-[0.82rem] max-[374px]:text-[0.78rem] min-[375px]:gap-2 font-semibold text-white active:bg-white/10"
              >
                <Icon name="whatsapp" size={18} className="text-whatsapp" />
                WhatsApp
              </a>
            </li>
            <li>
              <Link
                href={onQuotePage ? "#quote-form" : "/get-a-quote/"}
                className="flex h-12 items-center justify-center gap-1.5 rounded-full bg-cta text-[0.82rem] max-[374px]:text-[0.78rem] min-[375px]:gap-2 font-semibold text-white active:bg-cta-hover"
              >
                Get a quote
                <Icon name="arrowRight" size={16} />
              </Link>
            </li>
          </ul>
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
          {open && (<ClassicChatPanel onClose={() => setOpen(false)} />)}
        </AnimatePresence>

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
      </motion.div>
    </>
  );
}
