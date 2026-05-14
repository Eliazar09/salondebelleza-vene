"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import { beautyImages } from "@/services/pexels"

export function HeroSection() {
  const [email, setEmail] = useState("")
  const videoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    let trigger: ScrollTrigger | null = null
    
    if (videoRef.current) {
      trigger = ScrollTrigger.create({
        trigger: videoRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (videoRef.current) {
            gsap.set(videoRef.current, { yPercent: self.progress * 30 })
          }
        },
      })
    }
    
    return () => {
      if (trigger) trigger.kill()
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  }

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div ref={videoRef} className="absolute inset-0 z-0 h-[120%]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/ana.png"
        >
          <source src={beautyImages.videos.hero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/40 to-[#0a0a0a]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-8"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 bg-[#c9a961]/10 border border-[#c9a961]/20 rounded-full px-4 py-1.5"
          >
            <Star className="w-4 h-4 text-[#c9a961] fill-[#c9a961]" />
            <span className="text-[#c9a961] text-xs font-semibold tracking-widest uppercase">
              Estética Facial de Lujo en Maracaibo
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={itemVariants} className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] text-[#fafafa] tracking-tight">
              Realza tu Belleza con <br />
              <span className="font-serif italic text-[#c9a961]">MiamiStylls</span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#ffffff]/90 max-w-2xl leading-relaxed"
          >
            Especialistas en Micropigmentación, Diseño de Cejas y Faciales Premium. 
            El toque maestro de <span className="text-[#c9a961] font-medium">Ana Rodriguez</span> para una mirada inolvidable.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 mt-4"
          >
            <Link href="/booking">
              <Button
                variant="gold"
                size="xl"
                className="h-14 rounded-full px-10 premium-shadow group text-base"
              >
                Agendar Cita
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/services">
              <Button
                variant="outline"
                size="xl"
                className="h-14 rounded-full px-10 border-[#ffffff]/20 text-[#fafafa] hover:bg-[#fafafa]/10 text-base"
              >
                Explorar Servicios
              </Button>
            </Link>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mt-8"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-[#1a1a1a] flex items-center justify-center"
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#c9a961] to-[#8a723d]" />
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-[#fafafa] font-medium leading-none">Ana Rodriguez</p>
              <p className="text-[#ffffff]/60 text-sm mt-1">Master en Micropigmentación</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#ffffff]/40">Deslizar</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#c9a961] to-transparent" />
      </motion.div>
    </section>
  )
}
