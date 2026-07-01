'use client'

import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { IconSend, IconMapPin, IconPhone, IconMail, IconClock } from '@tabler/icons-react'
import { Container } from '@/ui/Container'
import { contactSchema, type ContactFormData } from '@/pages/home/schemas/contact'

export function ContactCta() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (_data: ContactFormData) => {
    // Simula envío — en prod iría a un servicio de email / CRM
    await new Promise((r) => setTimeout(r, 1200))
    reset()
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-cream">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="h1-badge text-forest inline-block mb-4">
              Contáctanos
            </span>
            <h2 className="h2-hero text-forest">
              ¿Listo para tu{' '}
              <span className="text-wine">próxima historia?</span>
            </h2>
            <p className="lead2 text-forest/70 mt-4 max-w-md">
              Cuéntanos qué sueñas y te enviaremos una propuesta personalizada
              en menos de 24 horas.
            </p>

            {/* Contact details */}
            <div className="mt-10 space-y-5">
              {[
                { icon: IconMapPin, label: 'Ubicación', value: 'Cusco, Perú' },
                { icon: IconPhone, label: 'WhatsApp', value: '+51 999 999 999' },
                { icon: IconMail, label: 'Email', value: 'hola@rikuytravel.com' },
                {
                  icon: IconClock,
                  label: 'Tiempo de respuesta',
                  value: 'Menos de 24 horas',
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-forest flex items-center justify-center text-sand shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="span-muted text-xs">{item.label}</p>
                      <p className="p-forest">{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-forest/10 space-y-5"
            >
              {/* Name */}
              <div>
                <label htmlFor="name" className="label text-forest text-xs mb-1.5 block">
                  Nombre completo *
                </label>
                <input
                  id="name"
                  {...register('name')}
                  placeholder="Ej: Carlos Mendoza"
                  className="w-full px-4 py-3 rounded-lg border border-forest/20 bg-cream/50 text-forest text-sm placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
                />
                {errors.name && (
                  <p className="text-wine text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email + Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="label text-forest text-xs mb-1.5 block">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="carlos@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-forest/20 bg-cream/50 text-forest text-sm placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
                  />
                  {errors.email && (
                    <p className="text-wine text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="label text-forest text-xs mb-1.5 block">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+51 999 999 999"
                    className="w-full px-4 py-3 rounded-lg border border-forest/20 bg-cream/50 text-forest text-sm placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
                  />
                  {errors.phone && (
                    <p className="text-wine text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* Destination */}
              <div>
                <label htmlFor="destination" className="label text-forest text-xs mb-1.5 block">
                  Destino de interés
                </label>
                <select
                  id="destination"
                  {...register('destination')}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20 bg-cream/50 text-forest text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
                >
                  <option value="">Selecciona un destino</option>
                  <option value="valle-sagrado">Valle Sagrado</option>
                  <option value="machu-picchu">Machu Picchu</option>
                  <option value="arequipa">Arequipa y Colca</option>
                  <option value="amazonia">Amazonía</option>
                  <option value="norte">Norte del Perú</option>
                  <option value="titicaca">Lago Titicaca</option>
                  <option value="otro">Otro / No sé aún</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="label text-forest text-xs mb-1.5 block">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register('message')}
                  placeholder="Cuéntanos sobre tu viaje ideal..."
                  className="w-full px-4 py-3 rounded-lg border border-forest/20 bg-cream/50 text-forest text-sm placeholder:text-forest/30 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all resize-none"
                />
                {errors.message && (
                  <p className="text-wine text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-sans inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-lg bg-forest text-white text-sm hover:bg-forest/90 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </span>
                ) : isSubmitSuccessful ? (
                  <span className="flex items-center gap-2">¡Mensaje enviado! Te contactaremos pronto.</span>
                ) : (
                  <span className="flex items-center gap-2">
                    Enviar mensaje
                    <IconSend size={16} />
                  </span>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
