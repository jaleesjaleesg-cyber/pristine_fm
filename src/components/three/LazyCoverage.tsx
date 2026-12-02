"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";
import { cn } from "@/lib/cn";
import { useWebGLAllowed } from "@/lib/useCapability";
import { CoverageMap } from "@/components/sections/CoverageMap";

const CoverageScene = dynamic(() => import("./CoverageScene"), { ssr: false });

/**
 * The 3D coverage map loads only on capable desktop devices (fine pointer,
 * WebGL, no reduced-motion preference) and only once it nears the viewport;
 * it stops rendering while off screen. Everyone else gets the flat dot map,
 * which carries the same information.
 */
export function LazyCoverage({
  active,
  onHover,
  progress,
  className,
}: {
  active: string | null;
  onHover: (name: string | null) => void;
  progress?: MotionValue<number>;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const webgl = useWebGLAllowed();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!webgl || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [webgl]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {webgl && near ? (
        <>
          <CoverageScene active={active} progress={progress} running={visible} />
          <span className="sr-only">
            Map of the UK showing Pristine FM coverage areas and offices in London, Manchester and Wetherby
          </span>
        </>
      ) : (
        <div className="mx-auto h-full max-w-[420px]">
          <CoverageMap active={active} onHover={onHover} />
        </div>
      )}
    </div>
  );
}
