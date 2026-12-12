import FadeIn from '../components/FadeIn'

const socials = [
  {
    name: 'Instagram',
    label: 'Insta',
    href: 'https://instagram.com/subhas.h__',
    imageSrc: '/icon-instagram.jpg',
  },
  {
    name: 'Threads',
    label: 'Threads',
    href: 'https://www.threads.net/@subhas.h__',
    imageSrc: '/icon-threads.jpg',
  },
  {
    name: 'X',
    label: 'X',
    href: 'https://x.com/_JodSubhash',
    imageSrc: '/icon-x.jpg',
  },
  {
    name: 'Email',
    label: 'Email',
    href: 'mailto:subhashtarzoo@gmail.com',
    imageSrc: '/icon-email.jpg',
  },
]

export default function ContactSocials() {
  return (
    <section className="w-full bg-[#0C0C0C] px-4 pb-8 pt-2 sm:px-8 sm:pb-10 md:px-10">
      <FadeIn
        delay={0}
        y={0}
        className="mx-auto flex w-full max-w-4xl flex-col items-center"
      >
        <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-6 sm:gap-x-14 md:gap-x-16">
          {socials.map(({ name, label, href, imageSrc }) => (
            <a
              key={name}
              href={href}
              target={name === 'Email' ? undefined : '_blank'}
              rel={name === 'Email' ? undefined : 'noopener noreferrer'}
              title={name}
              aria-label={name}
              className="group flex flex-col items-center gap-2 transition-transform duration-200 hover:scale-110"
            >
              <img
                src={imageSrc}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="h-10 w-10 rounded-[22%] object-cover drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:h-11 sm:w-11"
                draggable={false}
              />
              <span className="text-xs font-medium tracking-wide text-[#D7E2EA]/75 transition-colors group-hover:text-[#D7E2EA] sm:text-sm">
                {label}
              </span>
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
