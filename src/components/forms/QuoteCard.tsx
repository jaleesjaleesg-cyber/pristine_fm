"use client";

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
        "relative overflow-hidden border p-6 md:p-8",
        "form-dark rounded-xl border-white/15 bg-night-2",
        className,
      )}
    >
      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div>
          <Heading
            className={cn(
              "leading-tight",
              "text-[1.55rem] font-bold tracking-[-0.02em] text-white",
            )}
          >
            Get a free quote
          </Heading>
          <p className={cn("mt-1.5 text-[0.9rem]", "text-muted")}>
            Name, number and site postcode. We will call you back.
          </p>
        </div>
        <span
          className={cn(
            "mt-1 shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.08em]",
            "rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 text-muted",
          )}
        >
          24/7 control room
        </span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
