"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useWebGLAllowed } from "@/lib/useCapability";

const ShieldScene = dynamic(() => import("./ShieldScene"), { ssr: false });

/**
 * Loads the WebGL shield only on capable desktop devices, and only when it
 * scrolls near the viewport. Everyone else sees the flat logo.
 */
export function LazyShield({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useWebGLAllowed();
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setLoaded(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {enabled && loaded ? (
        <ShieldScene active={visible} />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Image src="/brand/shield.png" alt="" width={240} height={280} className="h-1/2 w-auto opacity-90 drop-shadow-2xl" />
        </div>
      )}
    </div>
  );
}
