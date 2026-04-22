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
import dynamic from "next/dynamic"
import { beautyImages } from "@/services/pexels"

// Lazy load heavy components for better performance
const ImageComparison = dynamic(
  () => import("@/components/image-comparison").then((mod) => mod.ImageComparison),
  { loading: () => <div className="h-[600px] bg-[#0a0a0a]" /> }
)

const flowingMenuItems = [
  { link: "/services#straight", text: "Alisamento", image: beautyImages.gallery[0].srcLarge },
  { link: "/services#lashes", text: "Cílios", image: beautyImages.gallery[1].srcLarge },
  { link: "/services#brows", text: "Sobrancelhas", image: beautyImages.gallery[2].srcLarge },
  { link: "/services", text: "Ver detalhes", image: beautyImages.gallery[11].srcLarge },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <HeroSection />
      <AboutSection />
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
      <ImageComparison />
      <TestimonialsSection />
      <GalleryPreview />
      <ContactSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
