import Navigation from "@/components/Navigation"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Founders from "@/components/sections/Founders"
import WhoIsItFor from "@/components/sections/WhoIsItFor"
import Leaders from "@/components/sections/Leaders"
import Members from "@/components/sections/Members"
import Events from "@/components/sections/Events"
import Partners from "@/components/sections/Partners"
import Media from "@/components/sections/Media"
import FAQ from "@/components/sections/FAQ"
import Contact from "@/components/sections/Contact"
import Footer from "@/components/Footer"
import BackgroundOrbs from "@/components/BackgroundOrbs"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <BackgroundOrbs />
      <Navigation />
      <Hero />
      <About />
      <Founders />
      <WhoIsItFor />
      <Leaders />
      <Members />
      <Events />
      <Partners />
      <Media />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
