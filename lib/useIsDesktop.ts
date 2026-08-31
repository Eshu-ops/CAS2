"use client";

import { useEffect, useState } from "react";

// Tailwind's `sm` breakpoint is 640px. We gate which layout MOUNTS (not just
// which is visually hidden) on this, because YouTube's IFrame API keeps
// playing in a display:none container. If both the mobile and desktop
// blocks stayed mounted and only one were hidden with CSS, the hidden one
// would still be a live background player — exactly what the brief says
// not to ship. So only the active breakpoint's block, and its single
// iframe, ever exists in the DOM.
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 640px)");
    setIsDesktop(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return isDesktop;
}
