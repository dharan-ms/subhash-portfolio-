import { useEffect, useRef } from 'react'
import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'

const cornerImages = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Moon icon',
    className:
      'pointer-events-none absolute top-[4%] left-[1%] z-20 hidden w-[90px] opacity-70 sm:block sm:left-[2%] sm:w-[160px] sm:opacity-100 md:left-[4%] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D object',
    className:
      'pointer-events-none absolute bottom-[8%] left-[3%] z-20 hidden w-[80px] opacity-70 sm:block sm:left-[6%] sm:w-[140px] sm:opacity-100 md:left-[10%] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Lego icon',
    className:
      'pointer-events-none absolute top-[4%] right-[1%] z-20 hidden w-[90px] opacity-70 sm:block sm:right-[2%] sm:w-[160px] sm:opacity-100 md:right-[4%] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D group',
    className:
      'pointer-events-none absolute bottom-[8%] right-[3%] z-20 hidden w-[100px] opacity-70 sm:block sm:right-[6%] sm:w-[170px] sm:opacity-100 md:right-[10%] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
] as const

const aboutPoints = [
  'I am Subhash, a second-year Electronics and Communication Engineering (ECE) student passionate about technology and innovation.',
  'I have a strong interest in electronics, embedded systems, communication technologies, and smart automation.',
  'I enjoy learning new things, exploring creative ideas, and developing practical solutions to real-world problems.',
  'I am eager to improve my technical skills and gain hands-on experience through projects.',
  'My goal is to become a successful engineer and contribute to innovative technologies.',
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { rootMargin: '120px' },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:px-8 sm:py-20 md:px-10 min-h-screen-safe"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/about-background-web.mp4"
          className="h-full w-full object-cover object-center"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#0C0C0C]/55" />
      </div>

      {cornerImages.map((image) => (
        <FadeIn
          key={image.alt}
          delay={image.delay}
          x={image.x}
          y={0}
          duration={0.9}
          className={image.className}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-auto w-full object-contain"
            draggable={false}
          />
        </FadeIn>
      ))}

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-1">
        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <ul className="flex w-full max-w-[640px] list-none flex-col gap-6 px-1 sm:gap-8 md:gap-10">
            {aboutPoints.map((point, index) => (
              <FadeIn key={point} delay={0.1 + index * 0.08} y={24}>
                <li
                  className="flex gap-3 text-left font-medium leading-relaxed text-[#D7E2EA] sm:gap-4"
                  style={{ fontSize: 'clamp(0.95rem, 2vw, 1.35rem)' }}
                >
                  <span
                    className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>

        <div className="mt-12 sm:mt-20 md:mt-24">
          <ContactButton href="#contact" />
        </div>
      </div>
    </section>
  )
}
