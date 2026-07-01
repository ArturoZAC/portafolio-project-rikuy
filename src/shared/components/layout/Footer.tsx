'use client'

import { Container } from '@/ui/Container'
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMail,
  IconMapPin,
} from '@tabler/icons-react'
import { useEmpresa } from '@/shared/helpers/empresa.store'
import logoSrc from '@/assets/logo/RIKUYLOGOOFF.png'
import iconazacSrc from '@/assets/logo/ICONAZAC.png'

export function Footer() {
  const year = new Date().getFullYear()
  const empresa = useEmpresa()

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-forest text-white">
      {/* Main */}
      <Container className="py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logoSrc} alt="Rikuy Travel" className="h-10 w-auto mb-4 brightness-0 invert" />
            <p className="text-white/60 text-sm max-w-xs">
              No vendemos paquetes. Construimos historias que se cuentan por años.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={empresa.facebook || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
              >
                <IconBrandFacebook size={18} className="text-white/70" />
              </a>
              <a
                href={empresa.instagram || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
              >
                <IconBrandInstagram size={18} className="text-white/70" />
              </a>
              <a
                href={`https://wa.me/${empresa.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
              >
                <IconBrandWhatsapp size={18} className="text-white/70" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h6 className="subtitle2-white mb-4">Navega</h6>
            <ul className="space-y-2.5">
              {['Nosotros', 'Ofertas', 'Paquetes', 'Contacto'].map((label) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(`#${label.toLowerCase()}`)}
                    className="text-white/60 text-sm hover:text-sand transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h6 className="subtitle2-white mb-4">Contacto</h6>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <IconMapPin size={16} className="text-sand shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">{empresa.direccion}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconBrandWhatsapp size={16} className="text-sand shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">{empresa.telefono[0]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconMail size={16} className="text-sand shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">{empresa.emails[0]}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h6 className="subtitle2-white mb-4">Horarios</h6>
            <ul className="space-y-2.5">
              <li className="text-white/60 text-sm">
                Lun – Vie: <span className="text-white/80">9:00 – 18:00</span>
              </li>
              <li className="text-white/60 text-sm">
                Sáb: <span className="text-white/80">10:00 – 14:00</span>
              </li>
              <li className="text-white/60 text-sm">
                Dom: <span className="text-white/80">Cerrado</span>
              </li>
              <li className="text-white/60 text-sm mt-3">
                ⏱ Respondemos en menos de 24 horas
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {year} Rikuy Travel. Todos los derechos reservados.
          </p>
          <a
            href="https://wa.me/51904390427"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/30 text-xs hover:text-sand transition-colors"
          >
            Desarrollado por
            <img src={iconazacSrc} alt="ICONAZAC" className="h-5 w-auto inline-block" />
          </a>
        </Container>
      </div>
    </footer>
  )
}
