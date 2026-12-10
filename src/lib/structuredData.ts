import { siteConfig } from "@/config/site";

/**
 * Builds schema.org Bakery JSON-LD using ONLY values from src/config/site.ts.
 *
 * Deliberately left out:
 *  - address / geo: the business has no public storefront.
 *  - ratings, reviews, prices, opening hours, awards: nothing unverified.
 * Optional fields (areaServed, Google profile) appear only when configured.
 */
export function bakeryJsonLd() {
  const sameAs = [siteConfig.instagram.url, siteConfig.facebook.pageUrl, siteConfig.googleBusinessUrl].filter(
    (u): u is string => typeof u === "string" && u.length > 0,
  );

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${siteConfig.domain}/#bakery`,
    name: siteConfig.name,
    url: siteConfig.domain,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    image: `${siteConfig.domain}/opengraph-image`,
    logo: `${siteConfig.domain}/icon.svg`,
    sameAs,
    hasMenu: `${siteConfig.domain}/treats`,
    knowsAbout: siteConfig.featuredTreats.map((t) => t.name),
  };

  if (siteConfig.serviceArea) data.areaServed = siteConfig.serviceArea;

  return data;
}

/** Serialises JSON-LD safely for an inline <script> (prevents </script> breakout). */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
