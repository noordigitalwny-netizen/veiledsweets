"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { FeedSkeleton } from "./FeedSkeleton";
import { JsonFeed } from "./JsonFeed";
import { SocialErrorBoundary } from "./SocialErrorBoundary";
import { useNearViewport } from "./useNearViewport";
import { WidgetEmbed } from "./WidgetEmbed";

/**
 * Client island for the live social feed. Nothing third-party is requested
 * until the section is near the viewport. Any failure swaps in `fallback`,
 * which is server-rendered and needs no JavaScript.
 */
export function LiveFeed({ fallback }: { fallback: ReactNode }) {
  const { widget, jsonFeedUrl, maxItems, timeoutMs } = siteConfig.socialFeed;
  const mode = widget.scriptSrc ? "widget" : jsonFeedUrl ? "json" : "none";

  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);
  const [failed, setFailed] = useState(false);
  const onFail = useCallback(() => setFailed(true), []);

  if (mode === "none" || failed) return <>{fallback}</>;

  let content: ReactNode = <FeedSkeleton />;
  if (near && mode === "widget") {
    content = (
      <WidgetEmbed
        scriptSrc={widget.scriptSrc}
        containerClass={widget.containerClass}
        containerAttributes={widget.containerAttributes}
        timeoutMs={timeoutMs}
        onFail={onFail}
      />
    );
  } else if (near && mode === "json") {
    content = <JsonFeed url={jsonFeedUrl} maxItems={maxItems} timeoutMs={timeoutMs} onFail={onFail} />;
  }

  return (
    <div ref={ref}>
      <SocialErrorBoundary fallback={fallback}>{content}</SocialErrorBoundary>
      {/* No JavaScript (or it's blocked): show the static grid instead. */}
      <noscript>{fallback}</noscript>
    </div>
  );
}
