"use client";

import { motion } from "framer-motion";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useEmpresa } from "@/shared/helpers/empresa.store";

export function WhatsAppFloat() {
  const whatsapp = useEmpresa((s) => s.whatsapp);

  return (
    <motion.a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-forest text-white shadow-lg hover:bg-forest/90 hover:scale-105 active:scale-95 transition-all"
      aria-label="Chat por WhatsApp"
    >
      <IconBrandWhatsapp size={28} />
    </motion.a>
  );
}
