"use client"

import { useState, useRef, useCallback } from "react"
import { motion } from "framer-motion"
import { Instagram, Facebook, Phone, MapPin } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"

interface SocialItem {
  icon: React.ElementType
  label: string
  href: string
}

const socialItems: SocialItem[] = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/" },
  { icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/5595991267894" },
  { icon: Phone, label: "Ligar", href: "tel:95991267894" },
  { icon: MapPin, label: "Local", href: "https://maps.google.com/?q=Manaus+AM" },
]

function SocialCard({ item }: { item: SocialItem }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }, [])

  const Icon = item.icon

  return (
    <a
      ref={ref}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group flex flex-col items-center gap-3 p-5 md:p-6 rounded-2xl bg-[#0f0f0f] border border-[#262626] hover:border-[#c9a961]/50 transition-all duration-300 min-w-[100px] md:min-w-[120px] overflow-hidden"
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(201, 169, 97, 0.15) 0%, transparent 50%)`
            : "none",
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Icon */}
      <div
        className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 border bg-[#1a1a1a] border-[#262626] text-[#ffffff] group-hover:border-[#c9a961] group-hover:text-[#c9a961] group-hover:bg-[#c9a961]/10 group-hover:scale-110"
      >
        <Icon className="w-5 h-5" />
      </div>

      {/* Label */}
      <span className="relative z-10 text-xs font-medium transition-colors duration-300 text-[#ffffff] group-hover:text-[#fafafa]">
        {item.label}
      </span>
    </a>
  )
}

export function SocialSection() {
  return (
    <section className="py-20 px-4 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-[#c9a961] text-sm tracking-[0.3em] uppercase mb-4">
            Conecte-se
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-4">
            Nossas <span className="font-serif italic text-[#c9a961]">Redes Sociais</span>
          </h2>
          <p className="text-[#ffffff] text-lg max-w-xl mx-auto mb-10">
            Siga-nos para acompanhar transformações, dicas de beleza e novidades do studio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {socialItems.map((item) => (
            <SocialCard key={item.label} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
