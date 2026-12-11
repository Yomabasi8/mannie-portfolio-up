import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { podcasts } from "../data/podcasts";

// All client covers. The Upwork version has no contact tile, so Unity Rock fills that slot instead.

export default function CoverArtSamples({ index }: { index: number }) {
  return (
    <section id="cover-art" className="scroll-mt-36 bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Cover Art"
          title="Cover Art"
          description="Bold, on-brand artwork built to stand out on every platform and in every feed."
        />

        {/* Bento grid: first cover is featured large. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {podcasts.map((podcast, i) => {
            const featured = i === 0;
            return (
              <Link
                key={podcast.slug}
                href={`/podcasts/${podcast.slug}`}
                className={`group relative aspect-square rounded-2xl overflow-hidden border-2 border-brand-black-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#0A3774] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-button ${
                  featured ? "col-span-2 row-span-2" : ""
                }`}
              >
                <Image
                  src={podcast.cover}
                  alt={`${podcast.name} cover art`}
                  fill
                  sizes={featured ? "(max-width: 768px) 92vw, 590px" : "(max-width: 768px) 45vw, 285px"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-brand-navy/90 text-white px-3 py-2.5 sm:px-4 sm:py-3 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-out">
                  <span className={`font-bricolage font-bold leading-tight line-clamp-1 ${featured ? "text-sm sm:text-lg" : "text-xs sm:text-sm"}`}>
                    {podcast.name}
                  </span>
                  <span className="font-jetbrains text-xs shrink-0" aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
