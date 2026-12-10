import { siteConfig } from "@/config/site";
import { ClockIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";
import { OrderButtons } from "./SocialButtons";

/** "How Made-to-Order Works": steps, lead time and order CTAs, all from site config. */
export function HowItWorks({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const StepHeading = headingLevel === "h1" ? "h2" : "h3";
  return (
    <section aria-labelledby="how-it-works" className="bg-linen/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div id="how-it-works">
          <SectionHeading as={headingLevel} eyebrow="Made to order" title="How Made-to-Order Works" intro={siteConfig.ordering.note} />
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.ordering.steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-ivory p-6">
              <span className="font-serif text-4xl text-rose [font-variant-numeric:lining-nums]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <StepHeading className="mt-2 font-serif text-2xl font-semibold text-cocoa">{s.title}</StepHeading>
              <p className="mt-2 text-[15px] leading-relaxed text-mocha">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 flex max-w-xl items-start justify-center gap-2 rounded-2xl bg-caramel-soft/60 px-5 py-4 text-left text-sm text-cocoa">
          <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
          <span>
            <strong className="font-semibold">Lead time:</strong> {siteConfig.ordering.leadTime}
          </span>
        </p>
        <OrderButtons className="mt-8 justify-center" />
      </div>
    </section>
  );
}
