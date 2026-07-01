'use client'

import { motion } from 'framer-motion'
import { Container } from '@/ui/Container'

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://picsum.photos/seed/rikuy-cusco-team/800/1000)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent" />
              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-cream/90 backdrop-blur-sm rounded-xl px-5 py-4 shadow-lg">
                <span className="h1-badge text-forest">Rikuy</span>
                <p className="text-forest text-sm mt-1">
                  {new Date().getFullYear() - 2019} años compartiendo el Perú auténtico
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="h1-badge text-forest inline-block mb-4">
              Sobre nosotros
            </span>

            <h2 className="h2-hero text-forest">
              Nacimos en Cusco,
              <br />
              <span className="text-wine">crecemos contigo</span>
            </h2>

            <div className="mt-6 space-y-4">
              <p className="text-forest/80">
                <strong className="text-forest">Rikuy Travel</strong> nació en 2019 en Cusco, cuando tres amigos guías de
                turismo —cansados de ver cómo las agencias tradicionales convertían viajes únicos
                en itinerarios de línea de producción— decidieron crear algo distinto.
              </p>
              <p className="text-forest/80">
                <em>&ldquo;Rikuy&rdquo;</em> significa <strong>ver</strong> en quechua, y esa fue siempre la idea: que cada
                viajero realmente <strong>vea</strong> el Perú, no solo lo visite.
              </p>
              <p className="text-forest/80">
                Empezaron con una sola ruta —el Valle Sagrado— y una promesa simple: cada tour
                diseñado a mano, cada guía con raíces reales en el lugar que muestra, y cada
                viajero tratado como huésped, no como número de grupo.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-forest/10 text-center">
              <div>
                <p className="display text-forest">2019</p>
                <p className="span-muted text-xs">Fundación</p>
              </div>
              <div>
                <p className="display text-forest">1</p>
                <p className="span-muted text-xs">Ruta inicial</p>
              </div>
              <div>
                <p className="display text-forest">∞</p>
                <p className="span-muted text-xs">Historias</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
