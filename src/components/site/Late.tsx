"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Wraps content that streams in through <Suspense>. React hydrates it after the
 * page shell, so ScrollMotion leaves it alone until this reports "ready";
 * otherwise GSAP's inline styles would appear before React has checked the markup.
 */
export function Late({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="contents" data-late={ready ? "ready" : "waiting"}>
      {children}
    </div>
  );
}
