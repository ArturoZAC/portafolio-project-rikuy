"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { IconMapSearch, IconFileDollar, IconBackpack, IconArrowRight } from "@tabler/icons-react";
import { Container } from "@/ui/Container";
import { PROCESS_STEPS } from "@/pages/home/interfaces";

const iconMap: Record<string, React.ReactNode> = {
  IconMapSearch: <IconMapSearch size={36} />,
  IconFileDollar: <IconFileDollar size={36} />,
  IconBackpack: <IconBackpack size={36} />,
};

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-forest relative overflow-hidden">
      {/* Decorativos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(234,176,75,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(122,46,56,0.1),transparent_60%)]" />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="h1-badge-white inline-block mb-4">Cómo funciona</span>
          <h2 className="h2-hero-white">
            Tres pasos para tu <span className="text-sand">próxima aventura</span>
          </h2>
        </motion.div>

        {/* ========== DESKTOP: fila horizontal ========== */}
        <div className="hidden md:flex items-start justify-center gap-0">
          {PROCESS_STEPS.map((step, i) => (
            <Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex-1 flex flex-col items-center text-center group px-4"
              >
                {/* Número grande de fondo */}
                <span className="absolute top-6 text-[120px] font-bold text-white/[0.03] select-none pointer-events-none leading-none">
                  {step.number}
                </span>

                {/* Círculo con icono */}
                <div className="relative mb-7">
                  <div className="w-24 h-24 rounded-full bg-white/5 border-2 border-sand/20 flex items-center justify-center group-hover:border-sand/60 group-hover:bg-white/10 transition-all duration-500">
                    <div className="text-sand group-hover:scale-110 transition-transform duration-500">
                      {iconMap[step.icon] || <IconMapSearch size={36} />}
                    </div>
                  </div>
                  {/* Badge de paso */}
                  <div className="absolute -top-1 -right-1 w-10 h-10 rounded-full bg-sand text-forest text-sm font-bold flex items-center justify-center shadow-lg">
                    {step.number}
                  </div>
                </div>

                <h3 className="h3-card-white mb-3">{step.title}</h3>
                <p className="p-white max-w-[260px]">{step.description}</p>
              </motion.div>

              {/* Flecha conectora entre pasos */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="flex items-center pt-12 px-2">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10">
                    <IconArrowRight size={20} className="text-sand/50" />
                  </div>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        {/* ========== MOBILE: timeline vertical ========== */}
        <div className="md:hidden relative">
          {/* Línea vertical */}
          <div className="absolute left-[39px] top-0 bottom-0 w-px bg-gradient-to-b from-sand/40 via-sand/20 to-transparent" />

          <div className="space-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start gap-5"
              >
                {/* Círculo con icono (alineado a la línea) */}
                <div className="relative z-10 shrink-0">
                  <div className="w-[78px] h-[78px] rounded-full bg-white/5 border-2 border-sand/30 flex items-center justify-center">
                    <div className="text-sand">{iconMap[step.icon] || <IconMapSearch size={28} />}</div>
                  </div>
                  {/* Número pequeño */}
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-sand text-forest text-[10px] font-bold flex items-center justify-center">
                    {step.number}
                  </div>
                </div>

                {/* Texto */}
                <div className="pt-3">
                  <h3 className="h4-white mb-1.5">{step.title}</h3>
                  <p className="p-white">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
