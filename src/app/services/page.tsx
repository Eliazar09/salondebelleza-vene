"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles, Crown, Clock, ChevronRight, ArrowRight, Eye, Star } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { beautyImages } from "@/services/pexels"
import { AnimatedText } from "@/components/ui/animated-shiny-text"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import { SquishyCard } from "@/components/ui/squishy-card"
import { ServiceCard } from "@/components/ui/service-card"
import { MovingDotCard } from "@/components/ui/moving-dot-card"

const microServices = [
  {
    name: "Micropigmentación",
    description: "Cejas perfectas con técnica avanzada y acabado natural.",
    price: "$ 20",
    duration: "2h",
    image: beautyImages.gallery[0].srcLarge,
    badge: "Estelar",
  },
  {
    name: "Microblading",
    description: "Diseño pelo a pelo hiperrealista para una mirada impactante.",
    price: "$ 15",
    duration: "1.5h",
    image: beautyImages.gallery[1].srcLarge,
    badge: "Popular",
  },
  {
    name: "Microshading",
    description: "Efecto polvo para cejas más definidas y sofisticadas.",
    price: "$ 25",
    duration: "2h",
    image: beautyImages.gallery[2].srcLarge,
  },
  {
    name: "Neutralización de Labios",
    description: "Corrige el tono y resalta la belleza natural de tus labios.",
    price: "$ 20",
    duration: "2h",
    image: beautyImages.gallery[5].srcLarge,
    badge: "Tendencia",
  },
  {
    name: "Microlips",
    description: "Color, definición y volumen visual para tus labios.",
    price: "$ 25",
    duration: "2h",
    image: beautyImages.gallery[9].srcLarge,
  },
  {
    name: "Delineado de Ojos",
    description: "Realza tu mirada de forma permanente con elegancia.",
    price: "$ 20",
    duration: "1.5h",
    image: beautyImages.gallery[8].srcLarge,
  },
]

const eyeServices = [
  {
    name: "Lifting de Pestañas",
    description: "Elevación natural y curvatura perfecta para tus pestañas.",
    price: "$ 15",
    duration: "1h",
    image: beautyImages.gallery[4].srcLarge,
  },
  {
    name: "Pestañas Pelo a Pelo",
    description: "Volumen y longitud personalizada para una mirada de lujo.",
    price: "$ 25",
    duration: "2h",
    image: beautyImages.gallery[6].srcLarge,
    badge: "Premium",
  },
]

const facialServices = [
  {
    name: "Limpieza Facial Profunda",
    description: "Elimina impurezas y renueva la luminosidad de tu piel.",
    price: "$ 20",
    duration: "1.5h",
    image: beautyImages.gallery[10].srcLarge,
  },
  {
    name: "Hidratación VIP",
    description: "Tratamiento intensivo para una piel de seda y radiante.",
    price: "$ 15",
    duration: "1h",
    image: beautyImages.gallery[11].srcLarge,
    badge: "Especial",
  },
]

const popularServices = [
  {
    title: "Micropigmentación",
    price: "$ 20",
    duration: "2h",
    description: "La técnica favorita para cejas perfectas en Maracaibo.",
    image: beautyImages.gallery[0].srcLarge,
    badge: "Más Solicitado",
  },
  {
    title: "Microblading",
    price: "$ 15",
    duration: "1.5h",
    description: "Diseño hiperrealista que transforma tu rostro.",
    image: beautyImages.gallery[1].srcLarge,
    badge: "Tendencia",
  },
  {
    title: "Microlips",
    price: "$ 25",
    duration: "2h",
    description: "Color y definición premium para unos labios de impacto.",
    image: beautyImages.gallery[9].srcLarge,
    badge: "Premium",
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero with Video */}
      <div className="relative h-[60vh] overflow-hidden mt-16">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          poster={beautyImages.gallery[2].srcLarge}
        >
          <source src={beautyImages.videos.hero} type="video/mp4" />
          <source src={beautyImages.videos.heroHD} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <div className="flex items-center gap-2 text-[#ffffff] text-xs tracking-widest mb-4">
            <Link href="/" className="hover:text-[#fafafa] transition-colors">Inicio</Link>
            <ChevronRight size={12} />
            <span className="text-[#fafafa]">Servicios</span>
          </div>
          <AnimatedText 
            text="Nuestros Servicios" 
            gradientColors="linear-gradient(90deg, #c9a961, #fff, #c9a961)"
            textClassName="text-[2.5rem] md:text-[5rem] font-bold"
          />
          <p className="text-[#ffffff] text-lg mt-4 max-w-xl">
            Micropigmentación y Estética Facial Premium en Maracaibo
          </p>
        </div>
      </div>

      {/* Container Scroll Animation Section */}
      <ContainerScroll
        titleComponent={
          <div className="mb-8">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-4">
              La <span className="font-serif italic text-[#c9a961]">Experiencia</span> MiamiStylls
            </h2>
            <p className="text-[#ffffff] max-w-md mx-auto">
              Un santuario de belleza diseñado para resaltar tu mejor versión
            </p>
          </div>
        }
      >
        <div className="relative h-full w-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={beautyImages.videos.booking} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0a0a0a]/60 flex items-center justify-center">
            <div className="text-center px-6">
              <h3 className="text-2xl md:text-4xl font-semibold text-[#fafafa] mb-2">
                Arte y <span className="font-serif italic text-[#c9a961]">precisión</span> en cada trazo
              </h3>
              <p className="text-[#ffffff]">Ana Rodriguez • Especialista en Micropigmentación</p>
            </div>
          </div>
        </div>
      </ContainerScroll>

      {/* Popular Services - Squishy Cards */}
      <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Servicios <span className="font-serif italic text-[#c9a961]">Exclusivos</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl mx-auto">
            Nuestras especialidades más solicitadas por clientas que buscan perfección
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 mb-20">
          {popularServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <SquishyCard {...service} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <MovingDotCard target={150} duration={2500} label="Clientas felices" />
          <MovingDotCard target={5} duration={2000} label="Años de experiencia" />
          <MovingDotCard target={12} duration={2000} label="Masterclasses dictadas" />
        </div>
      </section>

      {/* Micropigmentation Services */}
      <section id="micro" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Micropigmentación <span className="font-serif italic text-[#c9a961]">Avanzada</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Técnicas modernas para resaltar cejas, labios y ojos con resultados naturales y duraderos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {microServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ServiceCard
                title={service.name}
                price={service.price}
                duration={service.duration}
                description={service.description}
                image={service.image}
                badge={service.badge}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Eye Services */}
      <section id="eyes" className="py-20 px-4 md:px-12 max-w-7xl mx-auto bg-[#0f0f0f]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Mirada <span className="font-serif italic text-[#c9a961]">Impactante</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Diseños personalizados de pestañas para una expresión radiante y sofisticada
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {eyeServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ServiceCard
                title={service.name}
                price={service.price}
                duration={service.duration}
                description={service.description}
                image={service.image}
                badge={service.badge}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Facial Services */}
      <section id="facial" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Estética <span className="font-serif italic text-[#c9a961]">Facial</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Cuidado integral de la piel con protocolos premium para un rostro rejuvenecido
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {facialServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ServiceCard
                title={service.name}
                price={service.price}
                duration={service.duration}
                description={service.description}
                image={service.image}
                badge={service.badge}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Opening Hours */}
      <section className="py-20 px-4 md:px-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#141414] border border-[#262626] rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-[#fafafa] mb-8">
            Horario de <span className="font-serif italic text-[#c9a961]">Atención</span>
          </h2>
          <div className="space-y-4 max-w-sm mx-auto">
            <div className="flex justify-between py-3 border-b border-[#262626]">
              <span className="text-[#ffffff]">Lunes - Viernes</span>
              <span className="text-[#fafafa] font-medium">9h - 19h</span>
            </div>
            <div className="flex justify-between py-3 border-b border-[#262626]">
              <span className="text-[#ffffff]">Sábado</span>
              <span className="text-[#fafafa] font-medium">9h - 17h</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-[#ffffff]">Domingo</span>
              <span className="text-[#ef4444] font-medium">Cerrado</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-6">
            ¿Lista para lucir tu <span className="font-serif italic text-[#c9a961]">mejor</span> versión?
          </h2>
          <p className="text-[#ffffff] text-lg mb-8 max-w-xl mx-auto">
            Reserva tu cita con Ana Rodriguez y siente la diferencia de una atención premium
          </p>
          <Link href="/booking">
            <Button variant="gold" size="lg" className="h-14 px-10 rounded-full text-lg">
              Agenda tu cita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
