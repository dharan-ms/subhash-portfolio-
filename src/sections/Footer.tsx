export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full bg-[#0C0C0C] px-4 py-6 text-center sm:py-8">
      <p className="text-xs font-medium tracking-wide text-[#D7E2EA]/55 sm:text-sm">
        © {year} Subhash. All rights reserved.
      </p>
    </footer>
  )
}
