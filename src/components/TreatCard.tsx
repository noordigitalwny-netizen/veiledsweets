import Image from "next/image";
import { siteConfig, type Treat } from "@/config/site";
import { InstagramIcon } from "./icons";

export function TreatCard({ treat, preload = false }: { treat: Treat; preload?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-ivory shadow-[0_1px_0_rgba(59,42,34,0.06),0_12px_30px_-18px_rgba(59,42,34,0.35)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={treat.image}
          alt={treat.imageAlt}
          fill
          preload={preload}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {treat.tag && (
          <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold tracking-wide text-rose-deep">
            {treat.tag}
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl font-semibold text-cocoa">{treat.name}</h3>
          {treat.priceHint && <p className="shrink-0 text-sm font-medium text-caramel">{treat.priceHint}</p>}
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-mocha">{treat.description}</p>
        <a
          href={siteConfig.instagram.dmUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${treat.name} via Instagram (opens in a new tab)`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/25 px-4 text-sm font-medium text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
        >
          <InstagramIcon className="h-4 w-4" />
          Order via Instagram
        </a>
      </div>
    </article>
  );
}
