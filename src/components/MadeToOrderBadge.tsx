import { siteConfig } from "@/config/site";
import { WhiskIcon } from "./icons";

export function MadeToOrderBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-rose-deep/30 bg-rose-soft/60 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-rose-deep uppercase ${className}`}
    >
      <WhiskIcon className="h-4 w-4" />
      {siteConfig.ordering.badge}
    </span>
  );
}
