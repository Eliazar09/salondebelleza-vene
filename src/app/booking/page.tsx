"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  ArrowLeft, 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  MessageCircle, 
  HelpCircle,
  Scissors,
  User,
  CalendarDays,
  Check
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { beautyImages } from "@/services/pexels"

interface FormData {
  nome: string
  telefone: string
  comoConheceu: string
  servico: string
  descricao: string
  diaPreferido: string
  horario: string
  primeiraVez: string
  termos: boolean
}

const initialForm: FormData = {
  nome: "", telefone: "", comoConheceu: "",
  servico: "", descricao: "", diaPreferido: "", horario: "",
  primeiraVez: "nao", termos: false,
}

const steps = ["Tus Datos", "Servicio", "Preferencias", "Confirmación"]

const servicos = [
  { id: "micropigmentacion", nome: "Micropigmentación", descricao: "Cejas perfectas y naturales con efecto duradero", duracao: "2h", preco: "$ 20", popular: true },
  { id: "microblading", nome: "Microblading", descricao: "Diseño pelo a pelo hiperrealista", duracao: "1.5h", preco: "$ 15" },
  { id: "microshading", nome: "Microshading", descricao: "Efecto polvo para cejas más definidas", duracao: "2h", preco: "$ 25" },
  { id: "neutralizacion", nome: "Neutralización de Labios", descricao: "Corrige el tono natural de tus labios", duracao: "2h", preco: "$ 20" },
  { id: "microlips", nome: "Microlips", descricao: "Color y definición para tus labios", duracao: "2h", preco: "$ 25" },
  { id: "delineado", nome: "Delineado de Ojos", descricao: "Realza tu mirada de forma permanente", duracao: "1.5h", preco: "$ 20" },
]

const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]

const horarios = [
  { label: "Mañana", sub: "9h - 12h" },
  { label: "Tarde", sub: "12h - 17h" },
  { label: "Noche", sub: "17h - 19h" },
]

const faq = [
  { q: "¿Cuáles son los horarios de atención?", a: "Lunes a Viernes: 9h - 19h, Sábado: 9h - 17h, Domingo: Cerrado." },
  { q: "¿Necesito pedir cita?", a: "Atendemos con cita previa para garantizar una atención tranquila y a su tiempo." },
  { q: "¿Puedo cancelar o reprogramar?", a: "Sí, pedimos al menos 24 horas de anticipación para cancelaciones o reprogramaciones." },
  { q: "¿Cómo debo prepararme para la visita?", a: "Ven tranquila. Si tienes alguna preferencia, descríbela en las observaciones para coordinar antes de la atención." },
]

export default function BookingPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const setField = (field: keyof FormData, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const canNext = () => {
    if (step === 0) return form.nome && form.telefone
    if (step === 1) return form.servico
    if (step === 2) return form.diaPreferido && form.horario
    if (step === 3) return form.termos
    return true
  }

  const PHONE = "4141699512"
  const PHONE_E164 = `58${PHONE}`

  const handleSubmit = () => {
    if (!form.termos) return

    const servicoSelecionado = servicos.find(s => s.id === form.servico)

    const msg = [
      "CITA - MIAMISTYLLS",
      "",
      "DATOS DEL CLIENTE",
      `Nombre: ${form.nome}`,
      `Teléfono: ${form.telefone}`,
      form.comoConheceu ? `Cómo nos conoció: ${form.comoConheceu}` : "",
      "",
      "SERVICIO",
      `Servicio: ${servicoSelecionado?.nome}`,
      form.descricao ? `Descripción: ${form.descricao}` : "",
      `Primera vez: ${form.primeiraVez === "sim" ? "Sí" : "No"}`,
      "",
      "PREFERENCIAS",
      `Día preferido: ${form.diaPreferido}`,
      `Horario: ${form.horario}`,
    ].filter(Boolean).join("\n")

    const url = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(msg)}`
    window.open(url, "_blank", "noopener,noreferrer")
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero com video */}
      <div className="relative h-56 md:h-72 overflow-hidden mt-16">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster={beautyImages.gallery[0].src}
        >
          <source src={beautyImages.videos.booking} type="video/mp4" />
          <source src={beautyImages.videos.bookingHD} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <div className="flex items-center gap-2 text-[#ffffff] text-xs tracking-widest mb-4">
            <Link href="/" className="hover:text-[#fafafa] transition-colors">Inicio</Link>
            <ChevronRight size={12} />
            <span className="text-[#fafafa]">Agendar</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-[#fafafa] tracking-wide">
            AGENDA TU <span className="font-serif italic text-[#c9a961]">CITA</span>
          </h1>
          <p className="text-[#ffffff] text-sm mt-2">Da el primer paso para tu transformación</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-12 py-8 md:py-12">
        {submitted ? (
          <div className="max-w-lg mx-auto text-center py-20">
            <CheckCircle2 size={64} className="text-[#c9a961] mx-auto mb-6" />
            <h2 className="text-4xl font-semibold mb-3 tracking-wide text-[#fafafa]">¡SOLICITUD ENVIADA!</h2>
            <p className="text-[#ffffff] text-sm leading-relaxed mb-3">
              Tu solicitud de cita ha sido enviada. Nuestro equipo se pondrá en contacto pronto para confirmar tu horario.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/${PHONE_E164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#c9a961] text-[#0a0a0a] px-8 py-3 rounded-lg font-medium text-sm tracking-wider hover:bg-[#d4b978] transition-colors"
              >
                <MessageCircle size={16} />
                HABLAR POR WHATSAPP
              </a>
              <Link
                href="/"
                className="inline-block border border-[#262626] text-[#fafafa] px-8 py-3 rounded-lg font-medium text-sm tracking-wider hover:bg-[#1a1a1a] transition-colors"
              >
                VOLVER AL INICIO
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center gap-0 mb-3">
                  {steps.map((s, i) => (
                    <div key={s} className="flex items-center flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shrink-0 ${
                        i < step ? "bg-[#c9a961] text-[#0a0a0a]" : i === step ? "bg-[#c9a961] text-[#0a0a0a] ring-4 ring-[#c9a961]/20" : "bg-[#1a1a1a] text-[#ffffff]"
                      }`}>
                        {i < step ? <Check size={14} /> : i + 1}
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`flex-1 h-0.5 transition-all ${i < step ? "bg-[#c9a961]" : "bg-[#262626]"}`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between">
                  {steps.map((s, i) => (
                    <span key={s} className={`text-xs hidden sm:block ${i === step ? "text-[#c9a961] font-medium" : "text-[#ffffff]"}`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#141414] border border-[#262626] rounded-2xl p-4 sm:p-6 md:p-8"
                >
                  {/* Step 0 - Dados */}
                  {step === 0 && (
                    <div className="space-y-5">
                      <h2 className="text-2xl font-semibold tracking-wider mb-6 text-[#fafafa]">TUS DATOS</h2>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">Nombre Completo *</label>
                        <input
                          type="text"
                          value={form.nome}
                          onChange={e => setField("nome", e.target.value)}
                          placeholder="Tu nombre completo"
                          className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#fafafa] focus:outline-none focus:border-[#c9a961] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">Teléfono *</label>
                        <input
                          type="tel"
                          value={form.telefone}
                          onChange={e => {
                            const raw = e.target.value.replace(/\D/g, '').slice(0, 11)
                            setField("telefone", raw)
                          }}
                          placeholder="+58 412 0000000"
                          className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#fafafa] focus:outline-none focus:border-[#c9a961] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">¿Cómo nos conoció?</label>
                        <select
                          value={form.comoConheceu}
                          onChange={e => setField("comoConheceu", e.target.value)}
                          className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#fafafa] focus:outline-none focus:border-[#c9a961] transition-colors"
                        >
                          <option value="">Seleccione...</option>
                          <option>Instagram</option>
                          <option>Google</option>
                          <option>Recomendación de amigo</option>
                          <option>Facebook</option>
                          <option>Otro</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 1 - Servico */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <h2 className="text-2xl font-semibold tracking-wider mb-6 text-[#fafafa]">SELECCIONA EL SERVICIO</h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {servicos.map((servico) => (
                          <div
                            key={servico.id}
                            onClick={() => setField("servico", servico.id)}
                            className={`p-5 rounded-xl border cursor-pointer transition-all ${
                              form.servico === servico.id
                                ? "border-[#c9a961] bg-[#c9a961]/5"
                                : "border-[#262626] bg-[#0a0a0a] hover:border-[#c9a961]/30"
                            }`}
                          >
                            {servico.popular && (
                              <span className="inline-block px-2 py-0.5 bg-[#c9a961] text-[#0a0a0a] text-[10px] font-bold rounded-full mb-2">
                                POPULAR
                              </span>
                            )}
                            {servico.id === "combo" && (
                              <span className="inline-block px-2 py-0.5 bg-[#22c55e] text-[#0a0a0a] text-[10px] font-bold rounded-full mb-2">
                                PROMO
                              </span>
                            )}
                            <div className="flex items-center gap-2 mb-2">
                              <Scissors className="w-4 h-4 text-[#c9a961]" />
                              <h3 className="font-medium text-[#fafafa]">{servico.nome}</h3>
                            </div>
                            <p className="text-xs text-[#ffffff] mb-3">{servico.descricao}</p>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-[#ffffff] flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {servico.duracao}
                              </span>
                              <span className="text-[#c9a961] font-medium">{servico.preco}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">Observaciones</label>
                        <textarea
                          value={form.descricao}
                          onChange={e => setField("descricao", e.target.value)}
                          placeholder="¿Algún pedido especial o preferencia?"
                          rows={3}
                          className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#fafafa] focus:outline-none focus:border-[#c9a961] transition-colors resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2 - Preferencias */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <h2 className="text-2xl font-semibold tracking-wider mb-6 text-[#fafafa]">PREFERENCIAS</h2>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">Día Preferido *</label>
                        <div className="flex flex-wrap gap-2">
                          {diasSemana.map(dia => (
                            <button
                              key={dia}
                              onClick={() => setField("diaPreferido", dia)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                                form.diaPreferido === dia
                                  ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                                  : "border-[#262626] text-[#ffffff] hover:border-[#c9a961]/30 hover:text-[#fafafa]"
                              }`}
                            >
                              {dia}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">Horario Preferido *</label>
                        <div className="grid grid-cols-3 gap-3">
                          {horarios.map(h => (
                            <button
                              key={h.label}
                              onClick={() => setField("horario", h.label)}
                              className={`p-4 rounded-xl border text-left transition-all ${
                                form.horario === h.label
                                  ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                                  : "border-[#262626] hover:border-[#c9a961]/30"
                              }`}
                            >
                              <p className={`font-semibold text-sm ${form.horario === h.label ? "text-[#0a0a0a]" : "text-[#fafafa]"}`}>
                                {h.label}
                              </p>
                              <p className={`text-xs mt-0.5 ${form.horario === h.label ? "text-[#0a0a0a]/70" : "text-[#ffffff]"}`}>
                                {h.sub}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest text-[#ffffff] uppercase mb-2">¿Primera visita?</label>
                        <div className="flex gap-3">
                          {["sim", "nao"].map(v => (
                            <button
                              key={v}
                              onClick={() => setField("primeiraVez", v)}
                              className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                                form.primeiraVez === v ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]" : "border-[#262626] text-[#ffffff] hover:border-[#c9a961]/30"
                              }`}
                            >
                              {v === "sim" ? "Sí" : "No"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3 - Confirmacao */}
                  {step === 3 && (
                    <div>
                      <h2 className="text-2xl font-semibold tracking-wider mb-6 text-[#fafafa]">CONFIRMACIÓN</h2>
                      <div className="space-y-3 mb-8">
                        {[
                          { label: "Nombre", value: form.nome },
                          { label: "Teléfono", value: form.telefone },
                          { label: "Servicio", value: servicos.find(s => s.id === form.servico)?.nome },
                          { label: "Día", value: form.diaPreferido },
                          { label: "Horario", value: form.horario },
                        ].map(item => (
                          <div key={item.label} className="flex justify-between py-2.5 border-b border-[#262626]">
                            <span className="text-xs tracking-widest text-[#ffffff] uppercase">{item.label}</span>
                            <span className="text-sm text-[#fafafa] font-medium">{item.value || "-"}</span>
                          </div>
                        ))}
                      </div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.termos}
                          onChange={e => setField("termos", e.target.checked)}
                          className="mt-0.5 accent-[#c9a961] w-4 h-4 shrink-0"
                        />
                        <span className="text-sm text-[#ffffff] leading-relaxed">
                          Acepto los <a href="#" className="text-[#c9a961] underline">Términos de Servicio</a> y la <a href="#" className="text-[#c9a961] underline">Política de Privacidad</a>.
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className={`flex mt-8 ${step > 0 ? "justify-between" : "justify-end"}`}>
                    {step > 0 && (
                      <button
                        onClick={() => setStep(s => s - 1)}
                        className="flex items-center gap-2 text-sm font-medium text-[#ffffff] hover:text-[#fafafa] transition-colors"
                      >
                        <ArrowLeft size={16} />
                        Volver
                      </button>
                    )}
                    {step < 3 ? (
                      <button
                        onClick={() => canNext() && setStep(s => s + 1)}
                        disabled={!canNext()}
                        className="bg-[#c9a961] text-[#0a0a0a] px-8 py-3 rounded-lg font-medium text-sm tracking-wider hover:bg-[#d4b978] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        Continuar
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmit}
                        disabled={!form.termos}
                        className="bg-[#c9a961] text-[#0a0a0a] px-8 py-3 rounded-lg font-medium text-sm tracking-wider hover:bg-[#d4b978] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <MessageCircle size={16} />
                        Agenda tu cita
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info cards */}
              <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-[#c9a961] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#fafafa] mb-1">Tiempo de Respuesta</p>
                    <p className="text-xs text-[#ffffff] leading-relaxed">Respondemos en menos de 24 horas hábiles.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#c9a961] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#fafafa] mb-1">Política de Cancelación</p>
                    <p className="text-xs text-[#ffffff] leading-relaxed">Pedimos 24 horas de anticipación para cancelaciones.</p>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <HelpCircle size={18} className="text-[#c9a961]" />
                  <h3 className="text-lg font-semibold tracking-widest text-[#fafafa]">Dudas</h3>
                </div>
                <div className="space-y-3">
                  {faq.map((item, i) => (
                    <div key={i} className="border-b border-[#262626] pb-3 last:border-0">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full text-left flex items-center justify-between gap-2"
                      >
                        <span className="text-sm font-medium text-[#fafafa]">{item.q}</span>
                        <span className="text-[#ffffff] text-lg shrink-0">{openFaq === i ? "-" : "+"}</span>
                      </button>
                      {openFaq === i && (
                        <p className="text-xs text-[#ffffff] leading-relaxed mt-2">{item.a}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* PHONE CTA */}
              <div className="bg-[#c9a961] rounded-2xl p-6 text-center">
                <p className="text-xl font-semibold tracking-wider mb-2 text-[#0a0a0a]">WHATSAPP</p>
                <p className="text-xs text-[#0a0a0a]/70 mb-4">Haz clic para agendar con nosotros.</p>
                <a
                  href={`https://wa.me/58${PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#0a0a0a] text-[#c9a961] px-6 py-2.5 rounded-lg font-medium text-sm tracking-wider hover:bg-[#1a1a1a] transition-colors"
                >
                  <MessageCircle size={15} />
                  Agendar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
