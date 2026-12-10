import Image from "next/image";
import type { GalleryImage } from "@/config/site";

export function GalleryGrid({ images }: { images: readonly GalleryImage[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {images.map((img, i) => {
        const tile = (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-linen">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.04]"
            />
          </div>
        );
        return (
          <li key={`${img.src}-${i}`}>
            {img.href ? (
              <a href={img.href} target="_blank" rel="noopener noreferrer" aria-label={`${img.alt} (opens Instagram)`}>
                {tile}
              </a>
            ) : (
              tile
            )}
          </li>
        );
      })}
    </ul>
  );
}
