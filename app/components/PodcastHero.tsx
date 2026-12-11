import Image from "next/image";
import Link from "next/link";
import type { Podcast } from "../data/podcasts";

export default function PodcastHero({ podcast }: { podcast: Podcast }) {
  return (
    <section className="relative bg-brand-bg overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* Decorative waves behind the cover */}
      <div className="absolute -left-24 top-24 w-[420px] h-[420px] rounded-full bg-brand-button/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 font-jetbrains text-sm font-medium text-brand-black-light hover:text-brand-secondary transition-colors mb-10 sm:mb-12"
        >
          <span aria-hidden>←</span> All podcasts
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16 items-center">
          {/* Cover */}
          <div className="relative mx-auto w-full max-w-[420px] motion-safe:animate-fade-up">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-brand-button border-2 border-brand-black-dark" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border-2 border-brand-black-dark bg-white -rotate-2 transition-transform duration-500 ease-out hover:rotate-0">
              <Image
                src={podcast.cover}
                alt={`${podcast.name} cover art`}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details */}
          <div className="motion-safe:animate-fade-up" style={{ animationDelay: "120ms" }}>
            <p className="font-jetbrains text-sm tracking-widest text-brand-black-light/70 uppercase mb-3">
              Client Podcast
            </p>
            <h1 className="font-bricolage text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-black-dark leading-[1.1] tracking-tight">
              {podcast.name}
            </h1>

            {podcast.hosts && (
              <dl className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full bg-[#CFEEE0] px-4 py-2 border-2 border-brand-black-dark shadow-[2px_2px_0px_0px_#060606] font-jetbrains text-xs sm:text-sm">
                  <dt className="font-bold">Hosted by</dt>
                  <dd>{podcast.hosts}</dd>
                </div>
              </dl>
            )}

            {podcast.description && (
              <div className="mt-6 space-y-4">
                {podcast.description.map((paragraph) => (
                  <p key={paragraph} className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
