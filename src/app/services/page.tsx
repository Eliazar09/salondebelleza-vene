"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Scissors, Sparkles, Crown, Clock, ChevronRight, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { beautyImages } from "@/services/pexels"
import { AnimatedText } from "@/components/ui/animated-shiny-text"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import { SquishyCard } from "@/components/ui/squishy-card"
import { ServiceCard } from "@/components/ui/service-card"
import { MovingDotCard } from "@/components/ui/moving-dot-card"

const hairServices = [
  {
    name: "Alisamento capilar",
    description: "Fios alinhados, brilho e leveza com técnica personalizada.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[0].srcLarge,
  },
  {
    name: "Alisamento + finalização",
    description: "Tratamento + alinhamento + finalização para um acabamento impecável.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[6].srcLarge,
    badge: "Popular",
  },
  {
    name: "Selagem / alinhamento",
    description: "Redução de frizz e disciplina dos fios com resultado natural.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[10].srcLarge,
  },
  {
    name: "Escova e finalização",
    description: "Modelagem e acabamento para valorizar o caimento do cabelo.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[3].srcLarge,
  },
  {
    name: "Tratamento de brilho",
    description: "Nutrição e luminosidade para realçar a saúde dos fios.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[11].srcLarge,
  },
  {
    name: "Alisamento premium",
    description: "Técnica avançada com acabamento sofisticado e toque sedoso.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[7].srcLarge,
    badge: "Tendência",
  },
]

const shaveServices = [
  {
    name: "Extensão fio a fio",
    description: "Efeito natural para realçar o olhar com delicadeza.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[1].srcLarge,
  },
  {
    name: "Volume brasileiro",
    description: "Mais presença, leveza e acabamento uniforme.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[4].srcLarge,
    badge: "Clássico",
  },
]

const popularServices = [
  {
    title: "Alisamento capilar",
    price: "R$ 100",
    duration: "A definir",
    description: "Brilho, alinhamento e acabamento natural para o seu estilo.",
    image: beautyImages.gallery[0].srcLarge,
    badge: "Mais Popular",
  },
  {
    title: "Extensão de cílios",
    price: "R$ 100",
    duration: "A definir",
    description: "O olhar em destaque com técnica e leveza.",
    image: beautyImages.gallery[1].srcLarge,
    badge: "Tendência",
  },
  {
    title: "Design de sobrancelhas",
    price: "R$ 100",
    duration: "A definir",
    description: "Simetria e definição para valorizar seus traços.",
    image: beautyImages.gallery[2].srcLarge,
    badge: "Premium",
  },
]


const beardServices = [
  {
    name: "Design de sobrancelhas",
    description: "Mapeamento, simetria e naturalidade para um resultado elegante.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[2].srcLarge,
  },
  {
    name: "Design + henna",
    description: "Preenchimento suave para corrigir falhas e harmonizar o olhar.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[5].srcLarge,
    badge: "Premium",
  },
  {
    name: "Brow shaping",
    description: "Acabamento detalhado para um desenho limpo e sofisticado.",
    price: "R$ 100",
    duration: "A definir",
    image: beautyImages.gallery[8].srcLarge,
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
            <Link href="/" className="hover:text-[#fafafa] transition-colors">Início</Link>
            <ChevronRight size={12} />
            <span className="text-[#fafafa]">Serviços</span>
          </div>
          <AnimatedText 
            text="Nossos Serviços" 
            gradientColors="linear-gradient(90deg, #c9a961, #fff, #c9a961)"
            textClassName="text-[3rem] md:text-[5rem] font-bold"
          />
          <p className="text-[#ffffff] text-lg mt-4 max-w-xl">
            Alisamento, cílios e sobrancelhas com acabamento impecável
          </p>
        </div>
      </div>

      {/* Container Scroll Animation Section */}
      <ContainerScroll
        titleComponent={
          <div className="mb-8">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-4">
              A <span className="font-serif italic text-[#c9a961]">Experiência</span>
            </h2>
            <p className="text-[#ffffff] max-w-md mx-auto">
              Um espaço pensado para você se sentir confiante e bem cuidada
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
            <div className="text-center">
              <h3 className="text-2xl md:text-4xl font-semibold text-[#fafafa] mb-2">
                Beleza & <span className="font-serif italic text-[#c9a961]">autoestima</span> em cada detalhe
              </h3>
              <p className="text-[#ffffff]">Técnica, cuidado e um resultado que parece natural</p>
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
            Serviços <span className="font-serif italic text-[#c9a961]">Mais</span> Populares
          </h2>
          <p className="text-[#ffffff] max-w-xl mx-auto">
            Os queridinhos para realçar o olhar e deixar o cabelo impecável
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

      {/* Stats Section - Moving Dot Card */}
      <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <MovingDotCard target={135} duration={2500} label="Clientes atendidas" />
          <MovingDotCard target={5} duration={2000} label="Anos de experiência" />
          <MovingDotCard target={6} duration={2000} label="Técnicas e especialidades" />
        </div>
      </section>

      {/* Hair Services */}
      <section id="straight" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Alisamento <span className="font-serif italic text-[#c9a961]">capilar</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Alinhamento dos fios com técnica e cuidado para um resultado elegante
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hairServices.map((service, index) => (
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

      {/* Shave Services */}
      <section id="lashes" className="py-20 px-4 md:px-12 max-w-7xl mx-auto bg-[#0f0f0f]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Extensão de <span className="font-serif italic text-[#c9a961]">cílios</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Do natural ao marcante, com leveza e acabamento profissional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {shaveServices.map((service, index) => (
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

      {/* Beard Services */}
      <section id="brows" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-[#fafafa] mb-4">
            Design de <span className="font-serif italic text-[#c9a961]">sobrancelhas</span>
          </h2>
          <p className="text-[#ffffff] max-w-xl">
            Harmonia, simetria e definição para valorizar seus traços
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {beardServices.map((service, index) => (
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
            Horário de <span className="font-serif italic text-[#c9a961]">Funcionamento</span>
          </h2>
          <div className="space-y-4 max-w-sm mx-auto">
            <div className="flex justify-between py-3 border-b border-[#262626]">
              <span className="text-[#ffffff]">Segunda - Sexta</span>
              <span className="text-[#fafafa] font-medium">9h - 19h</span>
            </div>
            <div className="flex justify-between py-3 border-b border-[#262626]">
              <span className="text-[#ffffff]">Sábado</span>
              <span className="text-[#fafafa] font-medium">9h - 17h</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-[#ffffff]">Domingo</span>
              <span className="text-[#ef4444] font-medium">Fechado</span>
            </div>
            <div className="flex justify-between py-3 border-t border-[#262626] mt-2 pt-2">
              <span className="text-[#c9a961] font-medium">Promo Terça</span>
              <span className="text-[#c9a961] font-medium">Pagamento à vista</span>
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
            Pronto para ficar no seu <span className="font-serif italic text-[#c9a961]">melhor</span>?
          </h2>
          <p className="text-[#ffffff] text-lg mb-8 max-w-xl mx-auto">
            Agende seu horário e sinta a diferença no espelho
          </p>
          <Link href="/booking">
            <Button variant="gold" size="lg" className="h-14 px-10 rounded-full text-lg">
              Agendar
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
