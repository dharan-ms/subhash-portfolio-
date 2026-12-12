import FadeIn from '../components/FadeIn'

export default function MangaSection() {
  return (
    <section
      id="manga"
      className="relative w-full overflow-hidden bg-[#0C0C0C] px-4 pb-4 pt-12 sm:px-8 sm:pb-6 sm:pt-20 md:px-10 md:pb-8 md:pt-28"
    >
      <FadeIn delay={0.05} y={30} className="mx-auto w-full max-w-4xl">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="/subhash-manga-mobile.jpg"
          />
          <img
            src="/subhash-manga.jpg"
            alt="I'm Subhash manga artwork"
            width={2400}
            height={3600}
            loading="eager"
            decoding="async"
            className="mx-auto block h-auto w-full rounded-none object-contain"
            draggable={false}
          />
        </picture>
      </FadeIn>
    </section>
  )
}
