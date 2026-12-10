import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { ClockIcon } from "@/components/icons";
import { MadeToOrderBadge } from "@/components/MadeToOrderBadge";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialShowcase } from "@/components/social/SocialShowcase";
import { OrderButtons } from "@/components/SocialButtons";
import { TreatCard } from "@/components/TreatCard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const [hero] = siteConfig.galleryImages;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-2 md:pt-16 md:pb-24">
          <div>
            <MadeToOrderBadge />
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] font-semibold text-cocoa sm:text-6xl lg:text-7xl">
              Sweets made <em className="text-rose-deep">just for you</em>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mocha">
              Cupcakes, dipped Oreos and pretzels, marshmallow pops and celebration cakes, made with grace for your special events in Buffalo & WNY.
            </p>
            <OrderButtons className="mt-8" />
            <p className="mt-5 flex max-w-md items-start gap-2 text-sm text-mocha">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              {siteConfig.ordering.leadTime}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-rose-soft/70" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-linen">
              <Image src={hero.src} alt={hero.alt} fill preload fetchPriority="high" sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Made-to-order strip */}
      <section aria-label="How we bake" className="border-y border-cocoa/10 bg-ivory">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-8 text-center sm:grid-cols-3 sm:px-8">
          {[
            ["Made to Order", "Nothing sits on a shelf. Every order is baked fresh for your date."],
            ["Custom Designs", "Colors, flavors and themes to match your event."],
            ["Gelatin-Free Options", "Our marshmallow pops are 100% gelatin-free and vegetarian."],
          ].map(([title, body]) => (
            <li key={title}>
              <p className="font-serif text-2xl font-semibold text-cocoa">{title}</p>
              <p className="mt-1 text-sm text-mocha">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured treats */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Featured treats" title="Baked to celebrate" intro="A taste of what we make. Every item can be customized; just ask." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.featuredTreats.slice(0, 3).map((t) => (
              <TreatCard key={t.name} treat={t} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/treats" className="inline-flex min-h-12 items-center rounded-full border border-cocoa/30 px-6 font-medium text-cocoa transition-colors hover:bg-cocoa hover:text-ivory">
              See all treats
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      <SocialShowcase />

      <Faq />
    </>
  );
}
