import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Calm, grounded card wrapper. Accepts legacy `max` and `glare` props for
 * backwards compatibility without applying 3D pointer tilt or glare physics.
 */
export function TiltCard({
  children,
  className,
  max: _max,
  glare: _glare,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  void _max;
  void _glare;
  return <div className={cn("relative", className)}>{children}</div>;
}
