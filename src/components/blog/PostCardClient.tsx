import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/media";
import { Icon } from "@/components/ui/Icon";
import type { Post } from "@/content/posts";

export function PostCardClient({ post }: { post: Omit<Post, "html"> & { date: string } }) {
  const ph = photos[post.cover];
  return (
    <Link href={`/${post.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-night-2 transition-colors hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={ph.src}
          alt=""
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
          style={{ objectPosition: ph.focus }}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-night-2/80 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-label text-[0.62rem] text-white backdrop-blur">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-faint">
          {post.date}
          {post.readMinutes ? ` · ${post.readMinutes} min read` : ""}
        </p>
        <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-steel-light">{post.title}</h3>
        {post.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-white">
          Read guide <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
