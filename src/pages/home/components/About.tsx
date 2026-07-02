"use client";

import { motion } from "framer-motion";
import { IconDiamond, IconLineDashed } from "@tabler/icons-react";
import { Container } from "@/ui/Container";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream overflow-hidden relative">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <IconDiamond size={40} className="absolute top-12 left-[8%] text-forest/5" />
        <IconDiamond size={24} className="absolute top-32 right-[12%] text-forest/5 rotate-45" />
        <IconDiamond size={56} className="absolute bottom-20 left-[5%] text-forest/5" />
        <IconDiamond size={32} className="absolute bottom-40 right-[8%] text-forest/5 -rotate-12" />

        <IconLineDashed size={120} className="absolute top-1/2 -left-4 text-forest/5 -rotate-12" />
        <IconLineDashed size={80} className="absolute top-1/3 right-0 text-forest/5 rotate-45" />
        <IconLineDashed
          size={160}
          className="absolute bottom-1/4 -right-4 text-forest/5 rotate-12"
        />

        <IconDiamond size={16} className="absolute top-1/3 left-1/3 text-sand/10" />
        <IconDiamond size={20} className="absolute bottom-1/3 right-1/4 text-sand/10 rotate-90" />
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="h1-badge text-forest inline-block mb-4">Sobre nosotros</span>

            <h2 className="h2-hero text-forest">
              Nacimos en Cusco,
              <br />
              <span className="text-wine">crecemos contigo</span>
            </h2>

            <div className="mt-6 space-y-4">
              <p className="text-forest/80 relative pl-6 border-l-2 border-sand">
                <strong className="text-forest">Rikuy Travel</strong> nació en 2019 en Cusco, cuando
                tres amigos guías de turismo, cansados de ver cómo las agencias tradicionales
                convertían viajes únicos en itinerarios de línea de producción, decidieron crear
                algo distinto.
              </p>
              <p className="text-forest/80">
                <em>&ldquo;Rikuy&rdquo;</em> significa <strong>ver</strong> en quechua, y esa fue
                siempre la idea: que cada viajero realmente <strong>vea</strong> el Perú, no solo lo
                visite.
              </p>
              <p className="text-forest/80">
                Empezaron con una sola ruta, el Valle Sagrado, y una promesa simple: cada tour
                diseñado a mano, cada guía con raíces reales en el lugar que muestra, y cada viajero
                tratado como huésped, no como número de grupo.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-forest/10 text-center">
              <div>
                <p className="h2-hero text-forest">2019</p>
                <p className="span-muted">Fundación</p>
              </div>
              <div>
                <p className="h2-hero text-forest">1</p>
                <p className="span-muted">Ruta inicial</p>
              </div>
              <div>
                <p className="h2-hero text-forest">∞</p>
                <p className="span-muted">Historias</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://picsum.photos/seed/rikuy-cusco-team/800/1000)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/30 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
