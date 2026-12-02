"use client";

import { transform, useTransform, type MotionValue } from "motion/react";
import { useMemo } from "react";

/**
 * Maps a scroll progress value onto an output range, like
 * `useTransform(value, input, output)`, but through a plain function.
 *
 * Why: when a range-mapped `useScroll` value is bound directly to opacity or
 * transform, Motion hands it to a native ViewTimeline animation. In testing,
 * that native range did not match the requested offsets (the hero read 5.6%
 * progress at scrollY 0, leaving its copy at 81% opacity). A function
 * mapping keeps the value on Motion's JavaScript path, where
 * `scrollYProgress` is exact.
 */
export function useScrollMap<T>(value: MotionValue<number>, input: number[], output: T[]): MotionValue<T> {
  // Ranges are usually inline array literals, so memoise on their contents.
  const key = JSON.stringify([input, output]);
  const map = useMemo(() => {
    const [i, o] = JSON.parse(key) as [number[], T[]];
    return transform(i, o);
  }, [key]);
  return useTransform(value, map);
}
