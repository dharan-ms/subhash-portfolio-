type LiveProjectButtonProps = {
  className?: string
  href?: string
}

export default function LiveProjectButton({
  className = '',
  href = '#',
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      Live Project
    </a>
  )
}
