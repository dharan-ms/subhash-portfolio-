import FadeIn from '../components/FadeIn'

export default function ContactHeading() {
  return (
    <section
      id="contact"
      className="flex w-full items-center justify-center bg-[#0C0C0C] px-4 pb-3 pt-10 sm:pb-4 sm:pt-14 md:pt-16"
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
