import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Pristine FM home">
      <Image
        src="/brand/shield.png"
        alt=""
        width={240}
        height={280}
        priority
        className="h-10 w-auto drop-shadow-[0_4px_14px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-out-expo group-hover:-rotate-3 group-hover:scale-105"
        sizes="40px"
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span
          className={cn(
            "font-display text-[1.15rem] tracking-[-0.01em]",
            tone === "light" ? "text-white" : "text-graphite",
          )}
        >
          PRISTINE FM
        </span>
        <span className={cn("mt-1 font-label text-[0.62rem] tracking-[0.2em]", tone === "light" ? "text-muted" : "text-graphite-muted")}>
          K9 &amp; Security Services
        </span>
      </span>
    </Link>
  );
}
