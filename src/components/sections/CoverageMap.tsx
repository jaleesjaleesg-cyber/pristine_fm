"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import map from "@/data/uk-dots.json";
import { cn } from "@/lib/cn";

type Pt = [number, number];
const places = map.places as unknown as Record<string, Pt>;
const officePts = map.offices as unknown as Record<string, Pt>;

/**
 * Dot-matrix map of the UK, rasterised at build time from Natural Earth
 * boundaries. Coverage areas pulse; office locations are marked with rings.
 */
export function CoverageMap({ active, onHover }: { active?: string | null; onHover?: (name: string | null) => void }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [w, h] = map.viewBox;
  const [hover, setHover] = useState<string | null>(null);
  const current = active ?? hover;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${w} ${h}`}
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Map of the UK showing Pristine FM coverage areas and offices in London, Manchester and Wetherby"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d6322a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#d6322a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g>
        {(map.dots as unknown as Pt[]).map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={5.2}
            fill="#5b6f8c"
            initial={reduce ? false : { opacity: 0 }}
            animate={inView ? { opacity: 0.55 } : undefined}
            transition={{ duration: 0.6, delay: reduce ? 0 : (y / h) * 1.1 + (x / w) * 0.2 }}
          />
        ))}
      </g>
      {Object.entries(places).map(([name, [x, y]], i) => {
        const on = current === name;
        return (
          <g
            key={name}
            onMouseEnter={() => {
              setHover(name);
              onHover?.(name);
            }}
            onMouseLeave={() => {
              setHover(null);
              onHover?.(null);
            }}
            className="cursor-default"
          >
            <circle cx={x} cy={y} r={on ? 80 : 54} fill="url(#glow)" className="transition-all duration-500" />
            {!reduce && (
              <circle
                cx={x}
                cy={y}
                r={14}
                fill="none"
                stroke="#d6322a"
                strokeWidth={3}
                style={{
                  transformOrigin: `${x}px ${y}px`,
                  animation: `pulse-ring 2.6s ${i * 0.22}s ease-out infinite`,
                }}
              />
            )}
            <motion.circle
              cx={x}
              cy={y}
              r={on ? 15 : 11}
              fill="#d6322a"
              initial={reduce ? false : { scale: 0 }}
              animate={inView ? { scale: 1 } : undefined}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: reduce ? 0 : 1 + i * 0.08 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          </g>
        );
      })}
      {Object.entries(officePts).map(([name, [x, y]]) => (
        <g key={`o-${name}`} aria-hidden="true">
          <rect
            x={x - 24}
            y={y - 24}
            width={48}
            height={48}
            fill="none"
            stroke="#ffffff"
            strokeOpacity={0.7}
            strokeWidth={3}
            transform={`rotate(45 ${x} ${y})`}
          />
          <text
            x={name === "London" ? x - 40 : x + 40}
            y={y + 10}
            textAnchor={name === "London" ? "end" : "start"}
            className={cn("fill-white font-semibold")}
            style={{ fontSize: 34, fontStretch: "80%", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
