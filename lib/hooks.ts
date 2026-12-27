"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Reduced-motion preference that is always `false` for the server render and the
 * first client render, so hydration matches, then the visitor's real setting.
 */
export function useSafeReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const prefers = useReducedMotion();
  useEffect(() => setMounted(true), []);
  return mounted ? !!prefers : false;
}
