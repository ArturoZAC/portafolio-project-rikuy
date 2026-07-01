"use client";

import { motion } from "framer-motion";
import { IconArrowRight } from "@tabler/icons-react";
// TODO: Reemplazar con imagen real de Machu Picchu / Valle Sagrado
// import heroImg from '@/assets/images/hero-machu-picchu.jpg'

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] bg-forest overflow-hidden">
      {/* Overlay pattern / gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest/90 via-forest/70 to-forest/30 z-10" />

      {/* Background image placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(https://picsum.photos/seed/rikuy-andes/1600/1000)`,
        }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[100dvh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 w-full pt-24 pb-16">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="h1-badge-white inline-block mb-4">Turismo auténtico desde 2019</span>

            <h1 className="display-white max-w-xl">
              Descubre el Perú
              <br />
              <span className="text-sand">que pocos conocen</span>
            </h1>

            <p className="lead-white mt-6 max-w-lg">
              Viajes diseñados a mano por guías locales que aman su tierra. Cada ruta cuenta una
              historia. Cada viajero es un invitado.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={scrollToContact}
                className="btn-sans inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-sand text-forest text-sm hover:bg-sand/90 transition-all active:scale-[0.98]"
              >
                Explora nuestros destinos
                <IconArrowRight size={18} />
              </button>
              <button
                onClick={() =>
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-sans px-7 py-3 rounded-lg border border-white/30 text-white text-sm hover:bg-white/10 transition-all active:scale-[0.98]"
              >
                Nuestra historia
              </button>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://picsum.photos/seed/rikuy-machupicchu/800/1000)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
