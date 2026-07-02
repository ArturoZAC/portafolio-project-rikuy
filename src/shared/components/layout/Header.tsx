"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconMenu2, IconX, IconBrandWhatsapp } from "@tabler/icons-react";
import { NAV_LINKS } from "@/pages/home/interfaces";
import { useEmpresa } from "@/shared/helpers/empresa.store";
import logoSrc from "@/assets/logo/RIKUYLOGOOFF.png";
import logoWhiteSrc from "@/assets/logo/RIKUYLOGOWHITEOFF.png";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = useEmpresa((s) => s.whatsapp);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[88px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            src={scrolled ? logoSrc : logoWhiteSrc}
            alt="Rikuy Travel"
            className="h-20 w-auto transition-all duration-300"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className={`text-sm font-medium transition-colors duration-200 hover:text-sand ${
                scrolled ? "text-forest" : "text-white"
              }`}
            >
              {link.label}
            </button>
          ))}

          {/* Botón WhatsApp */}
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sans inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white transition-all active:scale-[0.98] hover:brightness-110"
            style={{ backgroundColor: "#25D366" }}
          >
            <IconBrandWhatsapp size={18} />
            Cotiza ahora
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? (
            <IconX size={28} className={scrolled ? "text-forest" : "text-white"} />
          ) : (
            <IconMenu2 size={28} className={scrolled ? "text-forest" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t border-forest/10 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="text-forest text-sm font-medium text-left py-2 hover:text-sand transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sans inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-white transition-all active:scale-[0.98] hover:brightness-110"
                style={{ backgroundColor: "#25D366" }}
              >
                <IconBrandWhatsapp size={18} />
                Cotiza ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
