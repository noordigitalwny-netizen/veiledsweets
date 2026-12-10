import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { OrderCallout } from "@/components/OrderCallout";
import { SectionHeading } from "@/components/SectionHeading";
import { TreatCard } from "@/components/TreatCard";

export const metadata: Metadata = pageMetadata({
  title: "Treats",
  description:
    "Cupcakes, custom dipped Oreos, dipped pretzels, gelatin-free marshmallow pops, Oreo cheesecake minis and celebration cakes from Veiled Sweets, all made to order. Order via Instagram or Facebook.",
  path: "/treats",
});

export default function TreatsPage() {
  return (
    <>
      <section className="px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            as="h1"
            eyebrow="Made to order"
            title="Our treats"
            intro="Everything is baked fresh for your order. Flavors, colors and sizes are flexible, so tell us what you have in mind."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.featuredTreats.map((t, i) => (
              <TreatCard key={t.name} treat={t} preload={i === 0} />
            ))}
          </div>
        </div>
      </section>
      <OrderCallout />
    </>
  );
}
