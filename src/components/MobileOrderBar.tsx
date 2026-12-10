import { siteConfig } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "./icons";

/** Sticky order bar shown only on small screens so ordering is always one tap away. */
export function MobileOrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cocoa/10 bg-ivory/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={siteConfig.instagram.dmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-cocoa whitespace-nowrap px-2 text-[13px] max-[380px]:text-xs font-medium text-ivory"
        >
          <InstagramIcon className="h-4 w-4 shrink-0" />
          Order via Instagram
        </a>
        <a
          href={siteConfig.facebook.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-cocoa/30 whitespace-nowrap px-2 text-[13px] max-[380px]:text-xs font-medium text-cocoa"
        >
          <FacebookIcon className="h-4 w-4 shrink-0" />
          Message on Facebook
        </a>
      </div>
    </div>
  );
}
