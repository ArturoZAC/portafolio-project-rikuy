"use client";

import { motion } from "framer-motion";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useEmpresa } from "@/shared/helpers/empresa.store";

const WHATSAPP_GREEN = "#25D366";

export function WhatsAppFloat() {
  const whatsapp = useEmpresa((s) => s.whatsapp);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Label */}
      <motion.span
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="btn-sans text-sm whitespace-nowrap bg-white px-4 py-2 rounded-full shadow-lg text-forest"
      >
        ¡Reserva tu viaje!
      </motion.span>

      {/* Botón circular */}
      <motion.a
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg hover:scale-105 active:scale-95 transition-all"
        style={{ backgroundColor: WHATSAPP_GREEN }}
        aria-label="Chat por WhatsApp"
      >
        <IconBrandWhatsapp size={28} />
      </motion.a>
    </div>
  );
}
