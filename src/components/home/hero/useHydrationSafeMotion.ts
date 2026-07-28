"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Hidden = Record<string, number | string>;

/**
 * Avoids Framer Motion hydration mismatches when `useReducedMotion()` and
 * entrance `initial` styles diverge between SSR and the first client paint.
 *
 * SSR + first paint: `ready` is false → `initial={false}` (final animate styles).
 * After mount (and if motion is allowed): key flips so the element remounts
 * with a real `initial` and the entrance animation plays once.
 */
export function useHydrationSafeMotion() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const ready = mounted && !reduce;

  function enterKey(id: string) {
    return ready ? `${id}-m` : `${id}-s`;
  }

  function enterInitial(hidden: Hidden) {
    return ready ? hidden : false;
  }

  return { ready, reduce, mounted, enterKey, enterInitial };
}
