import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FacebookIcon, GoogleIcon, InstagramIcon } from "./icons";

export function Footer() {
  return (
    <footer className="mt-auto bg-espresso pb-28 text-linen md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl italic">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-linen/75">{siteConfig.tagline}</p>
          <p className="mt-4 text-xs tracking-[0.18em] text-rose-soft uppercase">
            {siteConfig.ordering.badge} · No storefront
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={siteConfig.instagram.dmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rose-soft px-5 text-sm font-medium text-espresso transition-colors hover:bg-ivory"
            >
              <InstagramIcon className="h-4 w-4" /> Order via Instagram
            </a>
            <a
              href={siteConfig.facebook.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-linen/30 px-5 text-sm font-medium text-linen transition-colors hover:bg-linen hover:text-espresso"
            >
              <FacebookIcon className="h-4 w-4" /> Message on Facebook
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-1 text-sm">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="flex min-h-10 items-center text-linen/80 hover:text-ivory">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-1 text-sm">
          <a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-2 text-linen/80 hover:text-ivory">
            <InstagramIcon className="h-4 w-4" /> Instagram {siteConfig.instagram.handle}
          </a>
          <a href={siteConfig.facebook.pageUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-2 text-linen/80 hover:text-ivory">
            <FacebookIcon className="h-4 w-4" /> Facebook
          </a>
          {siteConfig.googleBusinessUrl && (
            <a href={siteConfig.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-2 text-linen/80 hover:text-ivory">
              <GoogleIcon className="h-4 w-4" /> Reviews on Google
            </a>
          )}
          <p className="mt-2 text-xs leading-relaxed text-linen/60">
            Pickup and delivery details are shared privately once your order is confirmed.
          </p>
        </div>
      </div>
      <div className="border-t border-linen/10 py-5 text-center text-xs text-linen/50">
        © {siteConfig.name}. Baked with love, made to order.
      </div>
    </footer>
  );
}
