"use client";

import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/media";
import { Icon } from "@/components/ui/Icon";
import type { Post } from "@/content/posts";
import { cn } from "@/lib/cn";
import { useSiteTheme } from "@/components/theme/ThemeProvider";

export function PostCardClient({ post }: { post: Omit<Post, "html"> & { date: string } }) {
  const { isMinimal, theme } = useSiteTheme();
  const sharp = theme === "4";
  const ph = photos[post.cover];

  return (
    <Link
      href={`/${post.slug}/`}
      className={cn(
        "group flex h-full flex-col overflow-hidden border transition-colors",
        isMinimal
          ? cn(
              "border-[var(--t-border)] bg-[var(--t-surface)] hover:[border-color:color-mix(in_srgb,var(--t-ink)_40%,transparent)]",
              sharp ? "rounded-[2px]" : "rounded-lg",
            )
          : "rounded-xl border-line bg-night-2 hover:border-line-strong",
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={ph.src}
          alt=""
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          style={{ objectPosition: ph.focus }}
        />
        {!isMinimal && (
          <>
            <span className="absolute inset-0 bg-gradient-to-t from-night-2/80 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-label text-[0.62rem] text-white backdrop-blur">
              {post.category}
            </span>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className={cn(isMinimal ? "font-label text-[0.66rem] text-[var(--t-faint)]" : "text-xs text-faint")}>
          {isMinimal ? `${post.category} · ` : ""}
          {post.date}
          {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
        </p>
        <h3
          className={cn(
            "mt-3 leading-snug transition-colors",
            isMinimal
              ? "font-[family-name:var(--t-font-heading)] [font-weight:var(--t-heading-weight)] text-[1.32rem] tracking-[-0.01em] text-[var(--t-ink)] group-hover:text-[var(--t-muted)]"
              : "text-lg font-bold text-white group-hover:text-steel-light",
          )}
        >
          {post.title}
        </h3>
        {post.description && (
          <p className={cn("mt-3 line-clamp-3 text-sm leading-relaxed", isMinimal ? "text-[var(--t-muted)]" : "text-muted")}>
            {post.description}
          </p>
        )}
        <span
          className={cn(
            "mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold",
            isMinimal ? "text-[var(--t-ink)]" : "text-white",
          )}
        >
          Read guide <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
