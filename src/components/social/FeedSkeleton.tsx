export function FeedSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading latest posts…</span>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-linen motion-reduce:animate-none" />
        ))}
      </ul>
    </div>
  );
}
