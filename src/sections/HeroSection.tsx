import FadeIn from '../components/FadeIn'
import MobileNav from '../components/MobileNav'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function HeroSection() {
  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-[#0C0C0C] h-screen-safe"
      style={{ overflowX: 'clip' }}
    >
      <h1 className="sr-only">Subhash — Portfolio</h1>

      <div className="absolute inset-0 z-0">
        <video
          src="/hero-neon-smoke.mp4"
          className="h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Subhash"
        />
      </div>

      <MobileNav />

      <FadeIn delay={0} y={-20} as="nav" className="relative z-20 hidden md:block">
        <nav className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>
    </section>
  )
}
