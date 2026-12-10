import { siteConfig } from "@/config/site";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FacebookIcon, InstagramIcon } from "@/components/icons";

/** Static fallback: profile cards + local photo grid. Needs no JavaScript. */
export function FallbackShowcase() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href={siteConfig.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-20 items-center gap-4 rounded-3xl bg-ivory p-5 transition-shadow hover:shadow-md"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-soft text-rose-deep">
            <InstagramIcon className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-xl font-semibold text-cocoa">Instagram</span>
            <span className="block truncate text-sm text-mocha">{siteConfig.instagram.handle} · latest bakes & stories</span>
          </span>
        </a>
        <a
          href={siteConfig.facebook.pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-20 items-center gap-4 rounded-3xl bg-ivory p-5 transition-shadow hover:shadow-md"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-caramel-soft text-cocoa">
            <FacebookIcon className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-xl font-semibold text-cocoa">Facebook</span>
            <span className="block truncate text-sm text-mocha">Updates, reviews & seasonal menus</span>
          </span>
        </a>
      </div>
      <div className="mt-6">
        <GalleryGrid images={siteConfig.galleryImages.slice(0, 8)} />
      </div>
    </div>
  );
}
