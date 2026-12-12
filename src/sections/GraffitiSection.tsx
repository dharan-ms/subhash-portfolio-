import FadeIn from '../components/FadeIn'

export default function GraffitiSection() {
  return (
    <section
      id="graffiti"
      className="relative w-full overflow-hidden bg-[#0C0C0C] px-0 pb-0 pt-0"
    >
      <FadeIn delay={0.05} y={20} className="w-full">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="/subhash-graffiti-mobile.jpg"
          />
          <img
            src="/subhash-graffiti.jpg"
            alt="Subhash graffiti banner"
            width={2560}
            height={1055}
            loading="eager"
            decoding="async"
            className="block h-auto w-full max-w-none object-cover object-center"
            draggable={false}
          />
        </picture>
      </FadeIn>
    </section>
  )
}
