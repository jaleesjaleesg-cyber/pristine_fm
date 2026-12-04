"use client";

import { useState } from "react";
import map from "@/data/uk-dots.json";
import { useSiteTheme, type ThemeId } from "@/components/theme/ThemeProvider";

type Pt = [number, number];
const dots = map.dots as unknown as Pt[];
const places = map.places as unknown as Record<string, Pt>;
const officePts = map.offices as unknown as Record<string, Pt>;

const officeLabels: Record<string, { dx: number; anchor: "start" | "end"; width: number }> = {
  London: { dx: 26, anchor: "start", width: 126 },
  Manchester: { dx: -26, anchor: "end", width: 186 },
  Wetherby: { dx: 26, anchor: "start", width: 158 },
};

type MapPalette = {
  dotFill: string;
  dotOpacity: number;
  pinIdle: string;
  pinActive: string;
  haloStroke: string;
  haloOpacity: number;
  officeStroke: string;
  pillBg: string;
  pillBorder: string;
  labelFill: string;
  pillRx: number;
};

const PALETTES: Record<ThemeId, MapPalette> = {
  "1": {
    dotFill: "#3a3a3a",
    dotOpacity: 0.72,
    pinIdle: "#ffffff",
    pinActive: "#d6322a",
    haloStroke: "#d6322a",
    haloOpacity: 0.45,
    officeStroke: "#ffffff",
    pillBg: "#141414",
    pillBorder: "rgba(255, 255, 255, 0.18)",
    labelFill: "#ffffff",
    pillRx: 8,
  },
  "2": {
    dotFill: "#d5d1c8",
    dotOpacity: 0.9,
    pinIdle: "#525252",
    pinActive: "#171717",
    haloStroke: "#171717",
    haloOpacity: 0.28,
    officeStroke: "#171717",
    pillBg: "#FAF9F6",
    pillBorder: "#E6E4DE",
    labelFill: "#171717",
    pillRx: 8,
  },
  "3": {
    dotFill: "#CBD5E1",
    dotOpacity: 0.9,
    pinIdle: "#3D4C61",
    pinActive: "#0F1F36",
    haloStroke: "#B91C1C",
    haloOpacity: 0.48,
    officeStroke: "#0F1F36",
    pillBg: "#FFFFFF",
    pillBorder: "#DCE3EC",
    labelFill: "#0F1F36",
    pillRx: 6,
  },
  "4": {
    dotFill: "#D4D4D4",
    dotOpacity: 0.9,
    pinIdle: "#4A4A4A",
    pinActive: "#C81E1E",
    haloStroke: "#C81E1E",
    haloOpacity: 0.36,
    officeStroke: "#0A0A0A",
    pillBg: "#FFFFFF",
    pillBorder: "#E2E2E2",
    labelFill: "#0A0A0A",
    pillRx: 0,
  },
  "5": {
    dotFill: "#D2CEC3",
    dotOpacity: 0.9,
    pinIdle: "#4A524F",
    pinActive: "#162420",
    haloStroke: "#9A7B4F",
    haloOpacity: 0.58,
    officeStroke: "#162420",
    pillBg: "#FCFBFA",
    pillBorder: "#E0DDD4",
    labelFill: "#162420",
    pillRx: 6,
  },
};

/**
 * Calm, flat 2D dot-matrix map of the UK rasterised from Natural Earth
 * boundaries. Regions highlight quietly on hover; offices sit at London,
 * Manchester and Wetherby.
 */
export function CoverageMap({
  active,
  onHover,
  tone,
}: {
  active?: string | null;
  onHover?: (name: string | null) => void;
  tone?: "dark" | "light";
}) {
  const { theme } = useSiteTheme();
  const paletteKey: ThemeId =
    tone === "dark" ? "1" : tone === "light" ? (theme === "1" ? "2" : theme) : theme;
  const palette = PALETTES[paletteKey];

  const [w, h] = map.viewBox;
  const [hover, setHover] = useState<string | null>(null);
  const current = active ?? hover;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-full w-full overflow-visible select-none"
      role="img"
      aria-label="Map of the UK showing Pristine FM coverage areas and offices in London, Manchester and Wetherby"
    >
      {/* Static UK silhouette */}
      <g aria-hidden="true">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4.8} fill={palette.dotFill} opacity={palette.dotOpacity} />
        ))}
      </g>

      {/* Coverage area pins */}
      {Object.entries(places).map(([name, [x, y]]) => {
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
            className="cursor-pointer"
          >
            <circle cx={x} cy={y} r={24} fill="transparent" />
            {on && (
              <circle
                cx={x}
                cy={y}
                r={24}
                fill="none"
                stroke={palette.haloStroke}
                strokeOpacity={palette.haloOpacity}
                strokeWidth={2.5}
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={on ? 14 : 9}
              fill={on ? palette.pinActive : palette.pinIdle}
              style={{ transition: "r 180ms ease, fill 180ms ease" }}
            />
          </g>
        );
      })}

      {/* Office markers: London, Manchester, Wetherby */}
      {Object.entries(officePts).map(([name, [x, y]]) => {
        const cfg = officeLabels[name] ?? { dx: 26, anchor: "start" as const, width: 150 };
        const textX = x + cfg.dx;
        const pillX = cfg.anchor === "start" ? textX - 14 : textX - cfg.width + 14;
        return (
          <g key={`o-${name}`} aria-hidden="true" className="pointer-events-none">
            <rect
              x={x - 13}
              y={y - 13}
              width={26}
              height={26}
              fill={palette.pillBg}
              fillOpacity={0.85}
              stroke={palette.officeStroke}
              strokeWidth={3}
              transform={`rotate(45 ${x} ${y})`}
            />
            <rect
              x={pillX}
              y={y - 23}
              width={cfg.width}
              height={46}
              rx={palette.pillRx}
              fill={palette.pillBg}
              fillOpacity={0.94}
              stroke={palette.pillBorder}
              strokeWidth={1.75}
            />
            <text
              x={textX}
              y={y + 9}
              textAnchor={cfg.anchor}
              fill={palette.labelFill}
              style={{
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
