import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

type Variant = "primary" | "outline" | "outlineDark" | "ghost" | "dark" | "whatsapp" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-signal text-white border-signal hover:bg-signal-hover hover:border-signal-hover shadow-[0_10px_30px_-10px_rgb(214_50_42/0.7)]",
  outline: "border-line-strong text-text hover:border-white/50 hover:bg-white/[0.04]",
  outlineDark: "border-graphite/25 text-graphite hover:border-graphite hover:bg-graphite/[0.04]",
  ghost: "border-transparent text-text hover:bg-white/[0.06]",
  dark: "bg-graphite text-bone border-graphite hover:bg-night",
  light: "bg-bone text-graphite border-bone hover:bg-white",
  whatsapp: "bg-whatsapp/10 text-text border-whatsapp/40 hover:bg-whatsapp/20 hover:border-whatsapp/70",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm gap-2",
  md: "h-12 px-5 text-[0.95rem] gap-2.5",
  lg: "h-14 px-7 text-base gap-3",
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

function Inner({ icon, arrow, children }: Pick<CommonProps, "icon" | "arrow" | "children">) {
  return (
    <>
      {icon && <Icon name={icon} size={18} className="shrink-0" />}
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
  "group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap rounded-md border font-semibold tracking-[0.005em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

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
  const cls = cn(base, variants[variant], sizes[size], className);
  const external = /^(https?:|tel:|mailto:)/.test(href) || href.endsWith(".jpg");
  if (external) {
    const newTab = href.startsWith("http") || href.endsWith(".jpg");
    return (
      <a
        href={href}
        className={cls}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <Inner icon={icon} arrow={arrow}>
          {children}
        </Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner icon={icon} arrow={arrow}>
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
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner icon={icon} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}
