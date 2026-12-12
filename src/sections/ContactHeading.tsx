import FadeIn from '../components/FadeIn'

export default function ContactHeading() {
  return (
    <section
      id="contact"
      className="flex w-full items-center justify-center bg-[#0C0C0C] px-4 py-10 sm:py-14 md:py-16"
    >
      <FadeIn delay={0} y={20}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.75rem, 12vw, 160px)' }}
        >
          Contact
        </h2>
      </FadeIn>
    </section>
  )
}
