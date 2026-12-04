"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

type Variant = "primary" | "outline" | "outlineDark" | "ghost" | "dark" | "whatsapp" | "light";
type Size = "sm" | "md" | "lg";

const darkVariants: Record<Variant, string> = {
  primary: "bg-cta text-white border-cta hover:bg-cta-hover hover:border-cta-hover hover:text-white",
  outline: "border-line-strong text-text hover:border-white/60 hover:bg-white/[0.04]",
  outlineDark: "border-graphite/25 text-graphite hover:border-graphite hover:bg-graphite/[0.04]",
  ghost: "border-transparent text-text hover:bg-white/[0.06]",
  dark: "bg-graphite text-bone border-graphite hover:bg-night",
  light: "bg-paper text-graphite border-paper hover:bg-white",
  whatsapp: "bg-transparent text-text border-whatsapp/45 hover:bg-whatsapp/10 hover:border-whatsapp/80",
};

const minimalVariants: Record<Variant, string> = {
  primary:
    "bg-[var(--t-cta)] text-[var(--t-cta-text)] border-[var(--t-cta)] hover:bg-[var(--t-cta-hover)] hover:border-[var(--t-cta-hover)] hover:text-[var(--t-cta-text)]",
  outline:
    "bg-transparent border-[var(--t-border-strong)] text-[var(--t-ink)] hover:border-[var(--t-ink)] hover:bg-[var(--t-subtle)]",
  outlineDark:
    "bg-transparent border-[var(--t-border-strong)] text-[var(--t-ink)] hover:border-[var(--t-ink)] hover:bg-[var(--t-subtle)]",
  ghost: "border-transparent text-[var(--t-ink)] hover:bg-[var(--t-subtle)]",
  dark: "bg-[var(--t-cta)] text-[var(--t-cta-text)] border-[var(--t-cta)] hover:bg-[var(--t-cta-hover)] hover:border-[var(--t-cta-hover)] hover:text-[var(--t-cta-text)]",
  light:
    "bg-[var(--t-surface)] text-[var(--t-ink)] border-[var(--t-border-strong)] hover:bg-[var(--t-subtle)] hover:border-[var(--t-ink)]",
  whatsapp:
    "bg-[var(--t-surface)] text-[var(--t-ink)] border-[var(--t-border-strong)] hover:border-[var(--t-ink)] hover:bg-[var(--t-subtle)]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.88rem] gap-2",
  md: "h-12 px-5 text-[0.94rem] gap-2.5",
  lg: "h-14 px-6 text-[0.98rem] gap-3",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  /** Show the sliding arrow used on primary calls to action. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

function Inner({
  icon,
  arrow,
  isMinimal,
  children,
}: Pick<CommonProps, "icon" | "arrow" | "children"> & { isMinimal: boolean }) {
  return (
    <>
      {icon && (
        <Icon
          name={icon}
          size={18}
          className={cn("shrink-0", isMinimal && icon === "whatsapp" && "text-[#15803d]")}
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative -mr-1 inline-flex h-5 w-5 overflow-hidden" aria-hidden="true">
          <Icon
            name="arrowRight"
            size={18}
            className="absolute inset-0 m-auto transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-6"
          />
          <Icon
            name="arrowRight"
            size={18}
            className="absolute inset-0 m-auto -translate-x-6 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0"
          />
        </span>
      )}
    </>
  );
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap border font-semibold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<"a">, "href" | "children" | "className">) {
  const { isMinimal, theme } = useSiteTheme();
  const radius = isMinimal ? (theme === "4" ? "rounded-[2px]" : "rounded-md") : "rounded-sm";
  const darkSurface = isMinimal && (variant === "primary" || variant === "dark") ? "dark" : undefined;
  const cls = cn(
    base,
    radius,
    isMinimal ? minimalVariants[variant] : darkVariants[variant],
    sizes[size],
    className,
  );
  const external = /^(https?:|tel:|mailto:)/.test(href) || href.endsWith(".jpg");
  if (external) {
    const newTab = href.startsWith("http") || href.endsWith(".jpg");
    return (
      <a
        href={href}
        data-surface={darkSurface}
        className={cls}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <Inner icon={icon} arrow={arrow} isMinimal={isMinimal}>
          {children}
        </Inner>
      </a>
    );
  }
  return (
    <Link href={href} data-surface={darkSurface} className={cls} {...rest}>
      <Inner icon={icon} arrow={arrow} isMinimal={isMinimal}>
        {children}
      </Inner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "children" | "className">) {
  const { isMinimal, theme } = useSiteTheme();
  const radius = isMinimal ? (theme === "4" ? "rounded-[2px]" : "rounded-md") : "rounded-sm";
  const darkSurface = isMinimal && (variant === "primary" || variant === "dark") ? "dark" : undefined;
  return (
    <button
      data-surface={darkSurface}
      className={cn(
        base,
        radius,
        isMinimal ? minimalVariants[variant] : darkVariants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      <Inner icon={icon} arrow={arrow} isMinimal={isMinimal}>
        {children}
      </Inner>
    </button>
  );
}
