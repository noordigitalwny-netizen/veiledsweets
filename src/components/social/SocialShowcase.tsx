import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { FallbackShowcase } from "./FallbackShowcase";
import { LiveFeed } from "./LiveFeed";

export function SocialShowcase() {
  return (
    <section aria-labelledby="social-heading" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div id="social-heading">
          <SectionHeading
            eyebrow={`Follow ${siteConfig.instagram.handle}`}
            title="Fresh from the oven"
            intro="Our latest bakes, straight from Instagram and Facebook."
          />
        </div>

        <div className="mt-12">
          <LiveFeed fallback={<FallbackShowcase />} />
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cocoa px-6 font-medium text-ivory transition-colors hover:bg-espresso"
          >
            <InstagramIcon />
            Follow on Instagram
          </a>
          <a
            href={siteConfig.facebook.pageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cocoa/30 bg-ivory/60 px-6 font-medium text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
          >
            <FacebookIcon />
            Visit on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
