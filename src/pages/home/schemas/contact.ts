import { z } from 'zod/v4'

export const contactSchema = z.object({
  name: z
    .string({ message: 'El nombre es obligatorio' })
    .min(2, 'Mínimo 2 caracteres')
    .max(80, 'Máximo 80 caracteres'),
  email: z
    .string({ message: 'El email es obligatorio' })
    .email('Email inválido'),
  phone: z
    .string()
    .min(7, 'Mínimo 7 dígitos')
    .max(20, 'Máximo 20 dígitos')
    .optional()
    .or(z.literal('')),
  destination: z
    .string()
    .max(100, 'Máximo 100 caracteres')
    .optional()
    .or(z.literal('')),
  message: z
    .string({ message: 'El mensaje es obligatorio' })
    .min(10, 'Mínimo 10 caracteres')
    .max(500, 'Máximo 500 caracteres'),
})

export type ContactFormData = z.infer<typeof contactSchema>
