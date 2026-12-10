import { siteConfig } from "@/config/site";
import { ClockIcon } from "./icons";
import { MadeToOrderBadge } from "./MadeToOrderBadge";
import { OrderButtons } from "./SocialButtons";

export function OrderCallout() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-rose-soft/70 px-6 py-12 text-center sm:px-12 sm:py-16">
        <MadeToOrderBadge />
        <h2 className="mt-5 font-serif text-4xl font-semibold text-cocoa sm:text-5xl">Let&apos;s bake something for you</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-mocha">
          Send us your date, your treats and your vision. We reply to every message.
        </p>
        <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-sm text-cocoa">
          <ClockIcon className="mt-0.5 h-4 w-4 shrink-0" />
          {siteConfig.ordering.leadTime}
        </p>
        <OrderButtons className="mt-8 justify-center" />
      </div>
    </section>
  );
}
