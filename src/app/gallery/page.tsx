import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { InstagramButton } from "@/components/SocialButtons";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Recent made-to-order cupcakes, cakes and dipped treats from Veiled Sweets. Follow along on Instagram and Facebook.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <section className="px-5 pt-12 pb-20 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          as="h1"
          eyebrow={siteConfig.instagram.handle}
          title="Gallery"
          intro="A peek at recent bakes. See the latest on Instagram."
        />
        <div className="mt-12">
          <GalleryGrid images={siteConfig.galleryImages} />
        </div>
        <div className="mt-12 flex justify-center">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-cocoa/30 px-6 font-medium text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
          >
            See more on Instagram
          </a>
        </div>
        <div className="mt-6 flex justify-center">
          <InstagramButton />
        </div>
      </div>
    </section>
  );
}
