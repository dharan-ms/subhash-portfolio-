import { useEffect, useMemo, useRef, useState } from 'react'
import { marqueeRow1, marqueeRow2 } from '../data/marquee'

function MarqueeRow({
  images,
  translateX,
}: {
  images: readonly string[]
  translateX: number
}) {
  const items = useMemo(() => [...images, ...images], [images])

  return (
    <div
      className="flex gap-2 sm:gap-3"
      style={{
        transform: `translate3d(${translateX}px, 0, 0)`,
        willChange: 'transform',
      }}
    >
      {items.map((src, index) => (
        <video
          key={`${src}-${index}`}
          src={src}
          className="marquee-video h-[140px] w-[220px] shrink-0 rounded-xl object-cover sm:h-[200px] sm:w-[320px] sm:rounded-2xl md:h-[250px] md:w-[390px]"
          muted
          loop
          playsInline
          preload="none"
        />
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  const [active, setActive] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '180px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const videos = section.querySelectorAll<HTMLVideoElement>('video.marquee-video')
    videos.forEach((video) => {
      if (active) {
        if (video.preload !== 'metadata') video.preload = 'metadata'
        void video.play().catch(() => undefined)
      } else {
        video.pause()
      }
    })
  }, [active, isMobile])

  useEffect(() => {
    if (!active) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const section = sectionRef.current
        if (section) {
          const next =
            (window.scrollY - section.offsetTop + window.innerHeight) * 0.3
          setOffset(next)
        }
        ticking = false
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [active])

  const row1 = isMobile ? marqueeRow1.slice(0, 6) : marqueeRow1
  const row2 = isMobile ? marqueeRow2.slice(0, 5) : marqueeRow2

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-8 pt-14 sm:pb-10 sm:pt-28 md:pt-36"
    >
      <div className="flex flex-col gap-2 sm:gap-3">
        <MarqueeRow images={row1} translateX={offset - 100} />
        <MarqueeRow images={row2} translateX={-(offset - 100)} />
      </div>
    </section>
  )
}
