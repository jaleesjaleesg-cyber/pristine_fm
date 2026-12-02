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
        preload
        className="h-9 w-auto transition-transform duration-500 ease-out-expo group-hover:scale-105"
        sizes="36px"
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] uppercase leading-none tracking-[0.01em]",
            tone === "light" ? "text-white" : "text-graphite",
          )}
        >
          Pristine FM
        </span>
        <span className={cn("mt-1 font-label text-[0.58rem] tracking-[0.14em]", tone === "light" ? "text-faint" : "text-graphite-muted")}>
          K9 &amp; Security Services
        </span>
      </span>
    </Link>
  );
}
