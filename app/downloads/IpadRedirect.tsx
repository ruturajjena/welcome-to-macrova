"use client";

import { useEffect } from "react";

/**
 * iPadOS 13+ sends a desktop Safari User-Agent ("Macintosh"), so the server
 * can't tell it from a Mac. Touch support is the only reliable signal, and
 * that's client-only — hence this small enhancement on top of the server-side
 * redirect. Real Macs have `maxTouchPoints === 0` and are left alone.
 */
export function IpadRedirect({ iosUrl }: { iosUrl: string }) {
  useEffect(() => {
    const isIpad =
      /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

    if (isIpad) window.location.replace(iosUrl);
  }, [iosUrl]);

  return null;
}
