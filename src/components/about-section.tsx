"use client"

import { motion } from "framer-motion"
import { MapPin, Heart, Sparkles, Scissors } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#0a0a0a]">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#c9a961] text-sm tracking-[0.3em] uppercase mb-3">
            Quiénes Somos
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#fafafa]">
            Ana <span className="font-serif italic text-[#c9a961]">Rodriguez</span>
          </h2>
        </motion.div>

        {/* Content Grid - Image Left, Info Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image - Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="relative max-w-sm mx-auto lg:mx-0"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ana.png"
                alt="Ana Rodriguez"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 via-transparent to-transparent" />
            </div>

            {/* Decorative border */}
            <div className="absolute -inset-3 border-2 border-[#c9a961]/30 rounded-2xl -z-10" />

            {/* Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#0a0a0a] border border-[#c9a961] rounded-full px-4 py-2 flex items-center gap-2 shadow-xl">
              <MapPin className="w-4 h-4 text-[#c9a961]" />
              <span className="text-[#ffffff] text-sm font-medium">Maracaibo</span>
            </div>
          </motion.div>

          {/* Info - Right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 text-[#ffffff] text-base lg:text-lg leading-relaxed mb-6">
              <p>
                Especialista en micropigmentación y estética facial premium, transformo miradas a través de técnicas exclusivas en Maracaibo.
              </p>
              <p>
                Con años de experiencia y formación continua, me he convertido en referente en Microblading, Microshading y Neutralización de labios.
              </p>
              <p className="text-[#c9a961] font-medium text-lg lg:text-xl">
                Fundadora de MiamiStylls, mi misión es resaltar tu belleza natural con elegancia y sofisticación.
              </p>
            </div>

            {/* Services icons */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-3 bg-[#141414] border border-[#262626] rounded-xl hover:border-[#c9a961]/50 transition-colors">
                <Sparkles className="w-6 h-6 text-[#c9a961] mx-auto mb-2" />
                <p className="text-[#ffffff] text-sm font-medium">Micro</p>
              </div>
              <div className="text-center p-3 bg-[#141414] border border-[#262626] rounded-xl hover:border-[#c9a961]/50 transition-colors">
                <Heart className="w-6 h-6 text-[#c9a961] mx-auto mb-2" />
                <p className="text-[#ffffff] text-sm font-medium">Pestañas</p>
              </div>
              <div className="text-center p-3 bg-[#141414] border border-[#262626] rounded-xl hover:border-[#c9a961]/50 transition-colors">
                <Scissors className="w-6 h-6 text-[#c9a961] mx-auto mb-2" />
                <p className="text-[#ffffff] text-sm font-medium">Cejas</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#c9a961]">5+</p>
                <p className="text-[#ffffff] text-sm mt-1">Años de Experiencia</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#c9a961]">135+</p>
                <p className="text-[#ffffff] text-sm mt-1">Clientes Satisfechas</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#c9a961]">Maracaibo</p>
                <p className="text-[#ffffff] text-sm mt-1">Sede Premium</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
