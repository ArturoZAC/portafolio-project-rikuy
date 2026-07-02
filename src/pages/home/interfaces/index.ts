/* ============================================================
   RIKUY TRAVEL — Tipos y Data
   ============================================================ */

export interface Package {
  id: string
  title: string
  subtitle: string
  description: string
  price: number
  currency: string
  duration: string
  image: string
  slug: string
  isOffer?: boolean
  discount?: number
  originalPrice?: number
}

export interface ProcessStep {
  number: number
  title: string
  description: string
  icon: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  destination: string
  message: string
}

/* ─────────────────────────────────────
   DATA
   ───────────────────────────────────── */

export const NAV_LINKS = [
  { label: 'Nosotros', href: '#about' },
  { label: 'Proceso', href: '#process' },
  { label: 'Ofertas', href: '#offers' },
  { label: 'Paquetes', href: '#packages' },
  { label: 'Contacto', href: '#contact' },
] as const

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Elige tu destino',
    description: 'Explora nuestros paquetes y elige la experiencia que más resuene contigo.',
    icon: 'IconMapSearch',
  },
  {
    number: 2,
    title: 'Cotiza sin compromiso',
    description: 'Te enviamos una propuesta personalizada en menos de 24 horas.',
    icon: 'IconFileDollar',
  },
  {
    number: 3,
    title: 'Viaja y vive el Perú',
    description: 'Déjate llevar por guías locales que te mostrarán el Perú auténtico.',
    icon: 'IconBackpack',
  },
]

export const FAQ_DATA: FAQItem[] = [
  {
    question: '¿Cómo puedo reservar un viaje?',
    answer:
      'Puedes contactarnos a través del formulario en esta página, por WhatsApp o email. Te enviaremos una propuesta personalizada en menos de 24 horas.',
  },
  {
    question: '¿Qué incluyen los paquetes?',
    answer:
      'Cada paquete incluye alojamiento, guía local certificado, transporte durante el tour y comidas seleccionadas. Los vuelos no están incluidos a menos que se especifique.',
  },
  {
    question: '¿Puedo personalizar mi viaje?',
    answer:
      '¡Claro! Todos nuestros paquetes son 100% personalizables. Trabajamos contigo para diseñar la experiencia que se ajuste a tus intereses y presupuesto.',
  },
  {
    question: '¿Cómo funcionan los pagos?',
    answer:
      'Solicitamos un 30% de anticipo para confirmar la reserva. El saldo restante se paga 15 días antes del viaje. Aceptamos transferencias, depósitos y PayPal.',
  },
  {
    question: '¿Qué pasa si cancelo?',
    answer:
      'Puedes cancelar gratis hasta 30 días antes del viaje. Entre 15 y 30 días, retenemos el 50%. Menos de 15 días, no aplica reembolso. En todos los casos, puedes reprogramar sin costo adicional.',
  },
  {
    question: '¿Viajan en grupos grandes?',
    answer:
      'No. Nuestros grupos son de máximo 8 personas para garantizar una experiencia auténtica y personalizada. También ofrecemos viajes privados.',
  },
]

export const PACKAGES_DATA: Package[] = [
  {
    id: 'valle-sagrado',
    title: 'Valle Sagrado Esencial',
    subtitle: 'Cusco · 3 días',
    description:
      'Recorre Pisac, Ollantaytambo y Moray con guías locales que conocen cada piedra.',
    price: 1590,
    currency: 'PEN',
    duration: '3 días / 2 noches',
    image: '',
    slug: 'valle-sagrado',
  },
  {
    id: 'machu-picchu-clasico',
    title: 'Machu Picchu Clásico',
    subtitle: 'Cusco · 5 días',
    description:
      'La ruta completa: Cusco, Valle Sagrado y el amanecer en Machu Picchu con guía nativo. Incluye transporte, ingresos y alimentación durante todo el recorrido.',
    price: 3290,
    currency: 'PEN',
    duration: '5 días / 4 noches',
    image: '',
    slug: 'machu-picchu-clasico',
    isOffer: true,
    discount: 20,
    originalPrice: 4110,
  },
  {
    id: 'arequipa-colca',
    title: 'Arequipa y Cañón del Colca',
    subtitle: 'Arequipa · 4 días',
    description:
      'Ciudad blanca, monasterios y el vuelo del cóndor en el cañón más profundo de América.',
    price: 1990,
    currency: 'PEN',
    duration: '4 días / 3 noches',
    image: '',
    slug: 'arequipa-colca',
  },
  {
    id: 'amazonia-exploracion',
    title: 'Amazonía - Exploración',
    subtitle: 'Puerto Maldonado · 4 días',
    description:
      'Navega por la selva, avista vida silvestre y convive con comunidades nativas.',
    price: 2490,
    currency: 'PEN',
    duration: '4 días / 3 noches',
    image: '',
    slug: 'amazonia-exploracion',
  },
  {
    id: 'norte-peru',
    title: 'Norte del Perú',
    subtitle: 'Lambayeque · 5 días',
    description:
      'Señor de Sipán, Chan Chan y las playas del norte con la mejor gastronomía marina.',
    price: 2790,
    currency: 'PEN',
    duration: '5 días / 4 noches',
    image: '',
    slug: 'norte-peru',
  },
  {
    id: 'titicaca-esencia',
    title: 'Lago Titicaca Esencia',
    subtitle: 'Puno · 3 días',
    description:
      'Las islas flotantes de los Uros, Taquile y la cosmovisión andina junto al lago navegable más alto del mundo.',
    price: 1390,
    currency: 'PEN',
    duration: '3 días / 2 noches',
    image: '',
    slug: 'titicaca-esencia',
  },
  {
    id: 'cusco-especial',
    title: 'Cusco + Vinicunca',
    subtitle: 'Cusco · 6 días',
    description:
      'Ciudad Imperial, Valle Sagrado, la espectacular Montaña de 7 Colores y el mejor café de la región. Incluye guía local, alimentación y transporte.',
    price: 4190,
    currency: 'PEN',
    duration: '6 días / 5 noches',
    image: '',
    slug: 'cusco-especial',
    isOffer: true,
    discount: 15,
    originalPrice: 4930,
  },
]

export const WHY_US = [
  {
    title: 'Guías locales',
    description: 'Todos nuestros guías nacieron y crecieron en los lugares que muestran.',
    icon: 'IconHeartHandshake',
  },
  {
    title: 'Grupos reducidos',
    description: 'Máximo 8 viajeros por grupo. Viajes íntimos, sin multitudes.',
    icon: 'IconUsersGroup',
  },
  {
    title: 'Diseño a medida',
    description: 'Cada itinerario se adapta a ti. No vendemos paquetes genéricos.',
    icon: 'IconAdjustments',
  },
  {
    title: 'Sin sorpresas',
    description: 'Precios transparentes, sin cargos ocultos. Lo que ves es lo que pagas.',
    icon: 'IconShieldCheck',
  },
  {
    title: 'Comunidad andina',
    description: 'Parte de tu viaje apoya directamente a comunidades locales.',
    icon: 'IconTree',
  },
  {
    title: 'Sostenibilidad',
    description: 'Operamos con prácticas responsables para cuidar los destinos que amamos.',
    icon: 'IconLeaf',
  },
]
