import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  tone = "light",
  minimal = false,
}: {
  className?: string;
  tone?: "light" | "dark";
  minimal?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center", minimal ? "gap-2.5" : "gap-3", className)}
      aria-label="Pristine FM home"
    >
      <Image
        src="/brand/shield.png"
        alt=""
        width={240}
        height={280}
        preload
        className={cn(
          "w-auto shrink-0 transition-transform duration-500 ease-out-expo",
          minimal ? "h-8 group-hover:scale-[1.03]" : "h-9 group-hover:scale-105",
        )}
        sizes={minimal ? "32px" : "36px"}
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        {minimal ? (
          <>
            <span
              className={cn(
                "text-[1.04rem] font-semibold leading-none tracking-[-0.02em]",
                tone === "light" ? "text-white" : "text-[#171717]",
              )}
            >
              Pristine FM
            </span>
            <span
              className={cn(
                "mt-1 text-[0.66rem] font-medium tracking-[0.02em]",
                tone === "light" ? "text-white/65" : "text-[#555555]",
              )}
            >
              K9 &amp; Security Services
            </span>
          </>
        ) : (
          <>
            <span
              className={cn(
                "font-display text-[1.45rem] uppercase leading-none tracking-[0.01em]",
                tone === "light" ? "text-white" : "text-graphite",
              )}
            >
              Pristine FM
            </span>
            <span
              className={cn(
                "mt-1 font-label text-[0.58rem] tracking-[0.14em]",
                tone === "light" ? "text-faint" : "text-graphite-muted",
              )}
            >
              K9 &amp; Security Services
            </span>
          </>
        )}
      </span>
    </Link>
  );
}
