import FadeIn from '../components/FadeIn'

const socials = [
  {
    name: 'Instagram',
    handle: '@subhas.h__',
    href: 'https://instagram.com/subhas.h__',
    imageSrc: '/icon-instagram.jpg',
  },
  {
    name: 'Threads',
    handle: '@subhas.h__',
    href: 'https://www.threads.net/@subhas.h__',
    imageSrc: '/icon-threads.jpg',
  },
  {
    name: 'X',
    handle: '@_JodSubhash',
    href: 'https://x.com/_JodSubhash',
    imageSrc: '/icon-x.jpg',
  },
  {
    name: 'Email',
    handle: 'subhashtarzoo@gmail.com',
    href: 'mailto:subhashtarzoo@gmail.com',
    imageSrc: '/icon-email.jpg',
  },
]

export default function ContactSocials() {
  return (
    <section className="w-full bg-[#0C0C0C] px-4 pb-12 pt-2 sm:px-8 sm:pb-16 sm:pt-3 md:px-10">
      <FadeIn
        delay={0}
        y={0}
        className="mx-auto flex w-full max-w-4xl flex-col items-center"
      >
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
          {socials.map(({ name, handle, href, imageSrc }) => (
            <a
              key={name}
              href={href}
              target={name === 'Email' ? undefined : '_blank'}
              rel={name === 'Email' ? undefined : 'noopener noreferrer'}
              title={`${name}: ${handle}`}
              aria-label={`${name} ${handle}`}
              className="group flex flex-col items-center gap-1.5 transition-transform duration-200 hover:scale-105"
            >
              <img
                src={imageSrc}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                className="h-9 w-9 rounded-[22%] object-cover drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:h-10 sm:w-10"
                draggable={false}
              />
              <span className="max-w-[7.5rem] truncate text-[10px] font-medium text-[#D7E2EA]/75 sm:max-w-none sm:text-xs">
                {handle}
              </span>
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
