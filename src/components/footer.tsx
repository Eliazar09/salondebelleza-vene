"use client"

import Link from "next/link"
import { Instagram, Phone, MapPin, Clock, Gift } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#262626]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4 group">
              <span className="text-3xl font-semibold tracking-tighter text-[#fafafa] transition-colors group-hover:text-[#c9a961]">
                MIAMI STYLLS
              </span>
            </Link>
            <p className="text-[#ffffff] text-sm leading-relaxed mb-4">
              MiamiStylls es un espacio de estética facial premium en Maracaibo, enfocado en micropigmentación, diseño de cejas y labios — siempre con una atención de lujo y profesional.
            </p>
            <div className="flex items-center gap-2 text-[#c9a961] text-sm">
              <Gift className="w-4 h-4" />
              <span>Atención con cita previa</span>
            </div>
            <div className="flex items-center gap-2 text-[#c9a961] text-sm mt-2">
              <span>Belleza y autoestima en cada detalle</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#fafafa] font-medium mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-[#ffffff] hover:text-[#c9a961] transition-colors text-sm"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[#ffffff] hover:text-[#c9a961] transition-colors text-sm"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-[#ffffff] hover:text-[#c9a961] transition-colors text-sm"
                >
                  Galería
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="text-[#ffffff] hover:text-[#c9a961] transition-colors text-sm"
                >
                  Reservar
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#fafafa] font-medium mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[#ffffff] text-sm">
                <MapPin className="w-4 h-4 text-[#c9a961] mt-0.5 shrink-0" />
                <span>Maracaibo, Venezuela</span>
              </li>
              <li className="flex items-center gap-2 text-[#ffffff] text-sm">
                <Phone className="w-4 h-4 text-[#c9a961]" />
                <a href="tel:584141699512" className="hover:text-[#c9a961] transition-colors">
                  +58 414-1699512
                </a>
              </li>
              <li className="flex items-start gap-2 text-[#ffffff] text-sm">
                <Clock className="w-4 h-4 text-[#c9a961] mt-0.5 shrink-0" />
                <div>
                  <p>Lun-Vie: 9h – 19h</p>
                  <p>Sábado: 9h – 17h</p>
                  <p>Domingo: Cerrado</p>
                </div>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-[#ffffff] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-[#ffffff] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="https://maps.google.com/?q=Maracaibo+Venezuela"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-[#ffffff] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#262626] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#ffffff] text-sm">
            {currentYear} MiamiStylls — Ana Rodriguez. Todos los derechos reservados.
          </p>
          <p className="text-[#ffffff] text-sm">
            Maracaibo, Venezuela
          </p>
        </div>
      </div>
    </footer>
  )
}
