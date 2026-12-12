import AboutSection from './sections/AboutSection'
import ContactHeading from './sections/ContactHeading'
import ContactSocials from './sections/ContactSocials'
import Footer from './sections/Footer'
import GraffitiSection from './sections/GraffitiSection'
import HeroSection from './sections/HeroSection'
import MangaSection from './sections/MangaSection'
import MarqueeSection from './sections/MarqueeSection'
import ProjectsSection from './sections/ProjectsSection'

export default function App() {
  return (
    <main
      className="min-h-screen w-full max-w-[100vw] bg-[#0C0C0C] font-kanit"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ProjectsSection />
      <MangaSection />
      <ContactHeading />
      <ContactSocials />
      <GraffitiSection />
      <Footer />
    </main>
  )
}
