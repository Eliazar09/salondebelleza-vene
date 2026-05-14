"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ServiceCard } from "@/components/ui/service-card"
import { beautyImages } from "@/services/pexels"

const services = [
  {
    name: "Micropigmentación",
    description: "Técnica avanzada para cejas perfectas y naturales con efecto duradero.",
    price: "$ 20",
    duration: "2h",
    image: beautyImages.gallery[0].srcLarge,
    badge: "Estelar",
  },
  {
    name: "Microblading",
    description: "Diseño pelo a pelo para una mirada impactante y cejas hiperrealistas.",
    price: "$ 15",
    duration: "1.5h",
    image: beautyImages.gallery[1].srcLarge,
    badge: "Popular",
  },
  {
    name: "Neutralización de Labios",
    description: "Corrige el tono y resalta la belleza natural de tus labios con suavidad.",
    price: "$ 20",
    duration: "2h",
    image: beautyImages.gallery[5].srcLarge,
    badge: "Tendencia",
  },
]

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    let st: ScrollTrigger | null = null
    
    if (ref.current) {
      st = ScrollTrigger.create({
        trigger: ref.current,
        start: "top 70%",
        onEnter: () => {
          gsap.fromTo(ref.current?.querySelectorAll(".service-item") || [], 
            { opacity: 0, y: 50 },
            { 
              opacity: 1, 
              y: 0, 
              stagger: 0.1,
              duration: 1,
              ease: "power3.out",
            }
          )
        },
        once: true
      })
    }
    
    return () => {
      if (st) st.kill()
    }
  }, [])

  return (
    <section ref={ref} className="py-20 px-4 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-4">
            Nuestros <span className="font-serif italic text-[#c9a961]">Servicios</span>
          </h2>
          <p className="text-[#ffffff] text-lg max-w-xl mx-auto">
            Técnicas que valorizan tus rasgos con delicadeza y sofisticación
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.name}
              className="service-item"
            >
              <ServiceCard
                title={service.name}
                price={service.price}
                duration={service.duration}
                description={service.description}
                image={service.image}
                badge={service.badge}
              />
            </div>
          ))}
        </div>

        <div
          className="text-center"
        >
          <Link href="/services">
            <Button variant="outline" className="mr-4 border-[#262626] text-[#fafafa] hover:bg-[#1a1a1a]">
              Ver Todos los Servicios
            </Button>
          </Link>
          <Link href="/booking">
            <Button variant="gold" className="premium-shadow group">
              Reservar cita
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
