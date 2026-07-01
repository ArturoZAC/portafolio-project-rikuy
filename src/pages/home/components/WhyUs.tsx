'use client'

import { motion } from 'framer-motion'
import {
  IconHeartHandshake,
  IconUsersGroup,
  IconAdjustments,
  IconShieldCheck,
  IconTree,
  IconLeaf,
} from '@tabler/icons-react'
import { Container } from '@/ui/Container'

const benefits = [
  {
    title: 'Guías locales',
    description: 'Todos nuestros guías nacieron y crecieron en los lugares que muestran.',
    icon: IconHeartHandshake,
  },
  {
    title: 'Grupos reducidos',
    description: 'Máximo 8 viajeros por grupo. Viajes íntimos, sin multitudes.',
    icon: IconUsersGroup,
  },
  {
    title: 'Diseño a medida',
    description: 'Cada itinerario se adapta a ti. No vendemos paquetes genéricos.',
    icon: IconAdjustments,
  },
  {
    title: 'Sin sorpresas',
    description: 'Precios transparentes, sin cargos ocultos. Lo que ves es lo que pagas.',
    icon: IconShieldCheck,
  },
  {
    title: 'Comunidad andina',
    description: 'Parte de tu viaje apoya directamente a comunidades locales.',
    icon: IconTree,
  },
  {
    title: 'Sostenibilidad',
    description: 'Operamos con prácticas responsables para cuidar los destinos que amamos.',
    icon: IconLeaf,
  },
]

export function WhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-white">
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
            Por qué Rikuy
          </span>
          <h2 className="h2-hero text-forest">
            Viaja diferente.{' '}
            <span className="text-wine">Viaja con propósito.</span>
          </h2>
          <p className="lead2 text-forest/70 mt-4 max-w-lg mx-auto">
            No somos una agencia tradicional. Somos locales que comparten su tierra.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group p-6 lg:p-8 rounded-2xl bg-cream hover:bg-forest transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-wine mb-4 group-hover:bg-forest/20 group-hover:text-sand transition-colors duration-300">
                  <Icon size={24} />
                </div>
                <h3 className="h4 text-forest group-hover:text-white transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="p-muted mt-2 group-hover:text-white/70 transition-colors duration-300">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
