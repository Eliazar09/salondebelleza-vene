import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ExperienceSection } from "@/components/experience-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { GalleryPreview } from "@/components/gallery-preview"
import { ContactSection } from "@/components/contact-section"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
import { StatsSection } from "@/components/stats-section"
import { FlowingMenu } from "@/components/ui/flowing-menu"
import { beautyImages } from "@/services/pexels"

function RitualSection() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden bg-[#0a0a0a]">
      <div className="relative z-10 max-w-[900px] mx-auto px-6 lg:px-12 text-center">
        <p className="font-serif text-3xl lg:text-5xl leading-relaxed text-[#fafafa] italic">
          &ldquo;Cada mirada cuenta una historia en su reflejo.
        </p>
        <p className="font-serif text-3xl lg:text-5xl leading-relaxed text-[#ffffff] italic mt-6">
          En la precisión de cada trazo, la transformación comienza.
        </p>
        <p className="font-serif text-3xl lg:text-5xl leading-relaxed text-[#ffffff] italic mt-6">
          El arte encuentra la piel, el tiempo se detiene,
        </p>
        <p className="font-serif text-3xl lg:text-5xl leading-relaxed text-[#ffffff] italic mt-6">
          y la belleza es refinada.
        </p>
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent" />
        </div>
      </div>
    </section>
  )
}

const flowingMenuItems = [
  { link: "/services#micro", text: "Micropigmentación", image: beautyImages.gallery[0].srcLarge },
  { link: "/services#eyes", text: "Pestañas", image: beautyImages.gallery[6].srcLarge },
  { link: "/services#facial", text: "Faciales", image: beautyImages.gallery[4].srcLarge },
  { link: "/services", text: "Ver detalles", image: beautyImages.gallery[11].srcLarge },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <HeroSection />
      
      <div className="relative">
        <AboutSection />
        <RitualSection />
      </div>

      <ServicesSection />
      
      {/* Flowing Menu Navigation */}
      <section className="py-12 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="h-[300px] md:h-[350px] rounded-2xl overflow-hidden">
          <FlowingMenu
            items={flowingMenuItems}
            speed={12}
            textColor="#ffffff"
            bgColor="#0a0a0a"
            marqueeBgColor="#c9a961"
            marqueeTextColor="#0a0a0a"
            borderColor="#262626"
          />
        </div>
      </section>
      
      <StatsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <GalleryPreview />
      <ContactSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
