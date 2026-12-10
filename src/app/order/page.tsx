import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata: Metadata = pageMetadata({
  title: "How to Order",
  description:
    "How made-to-order works at Veiled Sweets: message us on Instagram or Facebook, design your treats together, and arrange pickup or delivery by DM. No walk-in storefront.",
  path: "/order",
});

export default function OrderPage() {
  return (
    <>
      <HowItWorks headingLevel="h1" />
      <Faq />
    </>
  );
}
