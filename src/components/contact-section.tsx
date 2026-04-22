"use client"

import { motion } from "framer-motion"
import { Instagram, MessageCircle, MapPin } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#0a0a0a]">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#c9a961] text-sm tracking-[0.3em] uppercase mb-3">
            Contato
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#fafafa]">
            Nossas <span className="font-serif italic text-[#c9a961]">Redes Sociais</span>
          </h2>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Instagram */}
          <a
            href="https://www.instagram.com/studio_klissiarayane/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#141414] border border-[#262626] rounded-2xl hover:border-[#c9a961]/50 transition-all duration-300 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-[#c9a961]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#c9a961]/20 transition-colors">
              <Instagram className="w-7 h-7 text-[#c9a961]" />
            </div>
            <h3 className="text-xl font-semibold text-[#fafafa] mb-2">Instagram</h3>
            <p className="text-[#ffffff] text-sm">@studio_klissiarayane</p>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/5592984034160"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#141414] border border-[#262626] rounded-2xl hover:border-[#c9a961]/50 transition-all duration-300 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-[#c9a961]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#c9a961]/20 transition-colors">
              <MessageCircle className="w-7 h-7 text-[#c9a961]" />
            </div>
            <h3 className="text-xl font-semibold text-[#fafafa] mb-2">WhatsApp</h3>
            <p className="text-[#ffffff] text-sm">+55 (92) 98403-4160</p>
          </a>

          {/* Address */}
          <div className="group p-6 bg-[#141414] border border-[#262626] rounded-2xl hover:border-[#c9a961]/50 transition-all duration-300 text-center">
            <div className="w-14 h-14 rounded-full bg-[#c9a961]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#c9a961]/20 transition-colors">
              <MapPin className="w-7 h-7 text-[#c9a961]" />
            </div>
            <h3 className="text-xl font-semibold text-[#fafafa] mb-2">Endereço</h3>
            <p className="text-[#ffffff] text-sm">Rua do Porto, 1014</p>
            <p className="text-[#ffffff] text-sm">Compensa 2 - Manaus/AM</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
