"use client";

import { useEffect, useRef, useState } from "react";
import { FeedSkeleton } from "./FeedSkeleton";

/** Loads a third-party script once per page, even if several components ask. */
const scriptLoads = new Map<string, Promise<void>>();
function loadScript(src: string): Promise<void> {
  const existing = scriptLoads.get(src);
  if (existing) return existing;
  const p = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptLoads.delete(src);
      s.remove();
      reject(new Error(`Failed to load ${src}`));
    };
    document.body.appendChild(s);
  });
  scriptLoads.set(src, p);
  return p;
}

export function WidgetEmbed({
  scriptSrc,
  containerClass,
  containerAttributes,
  timeoutMs,
  onFail,
}: {
  scriptSrc: string;
  containerClass: string;
  containerAttributes: Record<string, string>;
  timeoutMs: number;
  onFail: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let done = false;

    // Consider the widget "rendered" once it has put something in its container.
    const mo = new MutationObserver(() => {
      if (el.childElementCount > 0 && !done) {
        done = true;
        setRendered(true);
        mo.disconnect();
      }
    });
    mo.observe(el, { childList: true, subtree: true });

    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        mo.disconnect();
        console.warn("[SocialShowcase] Widget did not render in time, showing fallback.");
        onFail();
      }
    }, timeoutMs);

    loadScript(scriptSrc).catch((err) => {
      if (done) return;
      done = true;
      mo.disconnect();
      clearTimeout(timer);
      console.warn("[SocialShowcase] Widget script blocked or failed, showing fallback.", err);
      onFail();
    });

    return () => {
      done = true;
      mo.disconnect();
      clearTimeout(timer);
    };
  }, [scriptSrc, timeoutMs, onFail]);

  return (
    <div>
      {!rendered && <FeedSkeleton />}
      {/* The widget script fills this container. Keep it in the DOM while loading. */}
      <div
        ref={containerRef}
        className={`${containerClass} ${rendered ? "" : "h-0 overflow-hidden"}`}
        {...containerAttributes}
      />
    </div>
  );
}
