import { siteConfig } from "@/config/site";
import { OrderButtons } from "./SocialButtons";

/** Concise FAQ from site config, with order/contact CTAs that go to Instagram or Facebook. */
export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-semibold tracking-[0.22em] text-rose-deep uppercase">Good to know</p>
        <h2 id="faq-heading" className="mt-3 text-center font-serif text-4xl font-semibold text-cocoa sm:text-5xl">
          Questions
        </h2>
        <div className="mt-8 divide-y divide-cocoa/10 rounded-3xl bg-ivory">
          {siteConfig.ordering.faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-cocoa [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl text-rose-deep transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-mocha">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-mocha">Still have a question? Send us a message.</p>
          <OrderButtons className="mt-5 justify-center" />
        </div>
      </div>
    </section>
  );
}
