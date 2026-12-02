import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The card that holds the quick quote form, shared by every page that shows it. */
export function QuoteCard({
  as: Heading = "p",
  id,
  className,
  children,
}: {
  /** Use "h2" where the card's title is a real heading in the page outline. */
  as?: "h2" | "p";
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={cn(
        "form-dark relative overflow-hidden rounded-[28px] border border-white/10 bg-night-2/90 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl md:p-8",
        className,
      )}
    >
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <Heading className="text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-white">Get a free quote</Heading>
          <p className="mt-1.5 text-[0.9rem] text-muted">Name, number and site postcode. We will call you back.</p>
        </div>
        <span className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full bg-whatsapp/10 px-2.5 py-1 text-[0.72rem] font-semibold text-whatsapp">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-[pulse-ring_2.4s_ease-out_infinite] rounded-full bg-whatsapp" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-whatsapp" />
          </span>
          24/7
        </span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
