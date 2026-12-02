"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
const cache = new Map<string, boolean>();

function check(key: string, fn: () => boolean) {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key)!;
}

/** Client-only feature checks (false during server rendering, no hydration mismatch). */
export function useMotionAllowed() {
  return useSyncExternalStore(
    noop,
    () =>
      check("motion", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        return !reduce && !conn?.saveData;
      }),
    () => false,
  );
}

export function useWebGLAllowed() {
  return useSyncExternalStore(
    noop,
    () =>
      check("webgl", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fine = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
        if (reduce || !fine) return false;
        const canvas = document.createElement("canvas");
        return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
      }),
    () => false,
  );
}
