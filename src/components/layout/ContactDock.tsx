"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { contact, whatsappLink } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Mobile: a persistent bottom bar with Call / WhatsApp / Quote.
 * Desktop: a floating WhatsApp button that appears after the hero.
 */
export function ContactDock() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 520));
  const onQuotePage = pathname === "/get-a-quote/";

  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line-strong bg-night/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <ul className="grid grid-cols-3">
          <li>
            <a href={contact.phone.href} className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-white">
              <Icon name="phone" size={20} />
              Call 24/7
            </a>
          </li>
          <li>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-16 flex-col items-center justify-center gap-1 border-x border-line text-xs font-semibold text-white"
            >
              <Icon name="whatsapp" size={20} className="text-whatsapp" />
              WhatsApp
            </a>
          </li>
          <li>
            <Link
              href={onQuotePage ? "#quote-form" : "/get-a-quote/"}
              className="flex h-16 flex-col items-center justify-center gap-1 bg-signal text-xs font-semibold text-white"
            >
              <Icon name="doc" size={20} />
              Get a quote
            </Link>
          </li>
        </ul>
      </nav>

      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8, pointerEvents: visible ? "auto" : "none" }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="group fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-3 rounded-full border border-whatsapp/40 bg-night-2/90 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] backdrop-blur-xl transition-colors hover:border-whatsapp lg:flex"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-white">
          <Icon name="whatsapp" size={20} />
        </span>
        Chat on WhatsApp
      </motion.a>
    </>
  );
}
