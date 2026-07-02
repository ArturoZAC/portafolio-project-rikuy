'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { IconClock, IconGift, IconBrandWhatsapp } from '@tabler/icons-react'
import { Container } from '@/ui/Container'
import { PACKAGES_DATA } from '@/pages/home/interfaces'
import { useCountdownStore } from '@/shared/store/useCountdownStore'
import { useEmpresa } from '@/shared/helpers/empresa.store'

export function Offers() {
  const { days, hours, minutes, seconds, isExpired, tick } = useCountdownStore()
  const whatsapp = useEmpresa((s) => s.whatsapp)

  useEffect(() => {
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [tick])

  const offers = PACKAGES_DATA.filter((p) => p.isOffer)

  return (
    <section id="offers" className="py-24 lg:py-32 bg-cream relative overflow-hidden">
      {/* Decorativo: línea sutil superior */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-forest via-wine to-forest" />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <span className="h1-badge inline-block mb-4">
            Ofertas limitadas
          </span>
          <h2 className="h2-hero">
            Aprovecha estas{' '}
            <span className="text-wine">ofertas exclusivas</span>
          </h2>
          <p className="lead mt-4 max-w-lg mx-auto">
            Precios especiales por tiempo limitado. Reserva antes de que se agoten.
          </p>
        </motion.div>

        {/* Countdown */}
        {!isExpired && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-white shadow-md">
              <IconClock size={18} className="text-sand" />
              <span className="label-white text-xs">Oferta termina en:</span>
              <div className="flex items-center gap-1 font-mono">
                <span className="text-sand font-bold text-lg tabular-nums">{String(days).padStart(2, '0')}</span>
                <span className="text-white/60 text-xs">d</span>
                <span className="text-white/20">:</span>
                <span className="text-sand font-bold text-lg tabular-nums">{String(hours).padStart(2, '0')}</span>
                <span className="text-white/60 text-xs">h</span>
                <span className="text-white/20">:</span>
                <span className="text-sand font-bold text-lg tabular-nums">{String(minutes).padStart(2, '0')}</span>
                <span className="text-white/60 text-xs">m</span>
                <span className="text-white/20">:</span>
                <span className="text-sand font-bold text-lg tabular-nums">{String(seconds).padStart(2, '0')}</span>
                <span className="text-white/60 text-xs">s</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Offer cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {offers.map((pkg, i) => {
            const savings = pkg.originalPrice ? pkg.originalPrice - pkg.price : 0

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                {/* Barra lateral decorativa */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-forest via-wine to-sand" />

                {/* Discount badge */}
                <div className="absolute -top-3 -right-3 z-10 w-20 h-20">
                  <div className="absolute inset-0 bg-wine text-white text-sm font-bold flex items-center justify-center rotate-12 rounded-bl-2xl shadow-lg">
                    -{pkg.discount}%
                  </div>
                </div>

                <div className="flex-1 flex flex-col p-6 lg:p-8 pl-8 lg:pl-10">
                  {/* Header + Description — ocupan el espacio disponible */}
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-wine shrink-0">
                        <IconGift size={20} />
                      </div>
                      <div>
                        <h3 className="h4 text-forest">{pkg.title}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="span-muted text-xs">{pkg.subtitle}</span>
                          <span className="opacity-20">·</span>
                          <span className="span-muted text-xs">{pkg.duration}</span>
                        </div>
                      </div>
                    </div>

                    <p className="leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Precio + CTA — bloque fijo al fondo */}
                  <div>
                    <div className="bg-cream rounded-xl p-4 mb-4 mt-5">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <span className="span-muted text-[10px] uppercase tracking-wider block mb-1">Precio especial</span>
                          <div className="flex items-baseline gap-2">
                            <span className="h4 text-wine font-bold">S/ {pkg.price}</span>
                            <span className="span-muted text-xs line-through">S/ {pkg.originalPrice}</span>
                          </div>
                        </div>
                        <div className="shrink-0 bg-wine/10 text-wine text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                          Ahorras S/ {savings}
                        </div>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${whatsapp}?text=¡Hola!%20Quiero%20reservar%20el%20paquete%20${encodeURIComponent(pkg.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sans inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-forest text-white hover:bg-forest/90 transition-all active:scale-[0.98]"
                    >
                      <IconBrandWhatsapp size={18} />
                      Reservar ahora
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
