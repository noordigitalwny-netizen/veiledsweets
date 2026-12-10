import { siteConfig } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "./icons";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium transition-colors duration-200 focus-visible:outline-2";

export function InstagramButton({
  label = "Order via Instagram",
  variant = "solid",
  className = "",
}: {
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const style =
    variant === "solid"
      ? "bg-cocoa text-ivory hover:bg-espresso"
      : "border border-cocoa/30 text-cocoa hover:bg-cocoa hover:text-ivory";
  return (
    <a
      href={siteConfig.instagram.dmUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${style} ${className}`}
    >
      <InstagramIcon />
      {label}
    </a>
  );
}

export function FacebookButton({
  label = "Message on Facebook",
  variant = "outline",
  className = "",
}: {
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const style =
    variant === "solid"
      ? "bg-rose-deep text-ivory hover:bg-cocoa"
      : "border border-cocoa/30 bg-ivory/60 text-cocoa hover:bg-cocoa hover:text-ivory";
  return (
    <a
      href={siteConfig.facebook.messengerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${style} ${className}`}
    >
      <FacebookIcon />
      {label}
    </a>
  );
}

/** The standard pair of order CTAs used across the site. */
export function OrderButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <InstagramButton />
      <FacebookButton />
    </div>
  );
}
