'use client'

import { motion } from 'framer-motion'
import { IconClock, IconArrowRight, IconMapPin } from '@tabler/icons-react'
import { Container } from '@/ui/Container'
import { PACKAGES_DATA } from '@/pages/home/interfaces'

export function Packages() {
  return (
    <section id="packages" className="py-24 lg:py-32 bg-cream">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="h1-badge text-forest inline-block mb-4">
            Nuestros paquetes
          </span>
          <h2 className="h2-hero text-forest">
            Elige tu{' '}
            <span className="text-wine">próxima aventura</span>
          </h2>
          <p className="lead2 text-forest/70 mt-4 max-w-lg mx-auto">
            Todos los paquetes son personalizables. Tú decides cómo, cuándo y con quién.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES_DATA.map((pkg, i) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Image placeholder */}
              <div className="relative h-48 bg-forest/10 overflow-hidden shrink-0">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: `url(https://picsum.photos/seed/rikuy-${pkg.id}/600/400)`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />

                {/* Badge */}
                {pkg.isOffer && (
                  <div className="absolute top-3 left-3 bg-sand text-forest text-xs font-bold px-2.5 py-1 rounded-full h1-badge">
                    -{pkg.discount}%
                  </div>
                )}

                {/* Duration */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <IconClock size={12} className="text-white" />
                  <span className="text-white text-xs">{pkg.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col p-5">
                <div className="flex-1">
                  <div className="flex items-start gap-1 mb-1">
                    <IconMapPin size={14} className="text-wine shrink-0 mt-0.5" />
                    <span className="span-muted text-xs">{pkg.subtitle}</span>
                  </div>

                  <h3 className="h4 text-forest mb-2">{pkg.title}</h3>

                  <p className="leading-relaxed">{pkg.description}</p>
                </div>

                {/* Precio + botón — siempre al fondo */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-forest/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="h4 text-wine font-bold">
                      S/ {pkg.price}
                    </span>
                    <span className="span-muted text-xs">{pkg.currency}</span>
                    {pkg.originalPrice && (
                      <span className="text-xs text-forest/30 line-through ml-1">
                        S/ {pkg.originalPrice}
                      </span>
                    )}
                  </div>
                  <button className="btn-sans inline-flex items-center gap-1 text-sm text-wine hover:text-wine/70 transition-all group-hover:gap-2">
                    Ver más <IconArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
