"use client";

import { useEffect, useState } from "react";
import { FeedSkeleton } from "./FeedSkeleton";
import { normalizeFeed, type FeedPost } from "./normalizeFeed";

type State = { status: "loading" } | { status: "ready"; posts: FeedPost[] };

export function JsonFeed({
  url,
  maxItems,
  timeoutMs,
  onFail,
}: {
  url: string;
  maxItems: number;
  timeoutMs: number;
  onFail: () => void;
}) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Feed responded ${res.status}`);
        const posts = normalizeFeed(await res.json(), maxItems);
        if (posts.length === 0) throw new Error("Feed returned no usable posts");
        if (!cancelled) setState({ status: "ready", posts });
      } catch (err) {
        if (cancelled) return;
        console.warn("[SocialShowcase] JSON feed unavailable, showing fallback.", err);
        onFail();
      } finally {
        clearTimeout(timer);
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [url, maxItems, timeoutMs, onFail]);

  if (state.status === "loading") return <FeedSkeleton count={Math.min(maxItems, 8)} />;

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {state.posts.map((post) => {
        const alt = post.caption ? post.caption.slice(0, 120) : "Recent Veiled Sweets post";
        const img = (
          // Remote feed images come from many CDNs; a plain lazy <img> avoids
          // routing them through the image optimizer.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.imageUrl}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
          />
        );
        return (
          <li key={post.id} className="aspect-[4/5] overflow-hidden rounded-2xl bg-linen">
            {post.href ? (
              <a href={post.href} target="_blank" rel="noopener noreferrer" className="block h-full" aria-label={`${alt} (opens in a new tab)`}>
                {img}
              </a>
            ) : (
              img
            )}
          </li>
        );
      })}
    </ul>
  );
}
