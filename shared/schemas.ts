import { z } from 'zod'

import { ACCESS_NEEDS, EVENT_FORMATS } from './constants'

export { ACCESS_NEEDS, EVENT_FORMATS }

export const registrationSchema = z.object({
  name: z.string().trim().min(2, 'Adınızı yazın.').max(80, 'Ad en fazla 80 karakter olabilir.'),
  email: z.email('Geçerli bir e-posta adresi yazın.').max(120).toLowerCase(),
  needs: z.array(z.enum(ACCESS_NEEDS)).max(ACCESS_NEEDS.length).default([]),
  note: z.string().trim().max(300, 'Not en fazla 300 karakter olabilir.').default(''),
  consent: z.literal(true, 'Devam etmek için aydınlatma onayını işaretleyin.'),
})

export const pledgeSchema = z.object({
  name: z.string().trim().min(2, 'Adınızı yazın.').max(40, 'Ad en fazla 40 karakter olabilir.'),
  text: z.string().trim().min(10, 'Sözünüz en az 10 karakter olmalı.').max(160, 'Sözünüz en fazla 160 karakter olabilir.'),
})

export const eventSchema = z.object({
  title: z.string().trim().min(3, 'Başlık en az 3 karakter olmalı.').max(100),
  summary: z.string().trim().min(10, 'Özet en az 10 karakter olmalı.').max(280),
  category: z.string().trim().min(2, 'Kategori yazın.').max(30),
  startsAt: z.iso.datetime('Geçerli bir tarih seçin.'),
  location: z.string().trim().min(2, 'Yer yazın.').max(100),
  format: z.enum(EVENT_FORMATS),
  capacity: z.number('Kontenjan yazın.').int().min(1, 'Kontenjan en az 1 olmalı.').max(100000),
  access: z.array(z.enum(ACCESS_NEEDS)).max(ACCESS_NEEDS.length).default([]),
  published: z.boolean().default(true),
})

export const loginSchema = z.object({ password: z.string().min(1, 'Parolayı yazın.').max(200) })

export const pledgeStatusSchema = z.object({ status: z.enum(['pending', 'approved', 'rejected']) })

export type AccessNeed = (typeof ACCESS_NEEDS)[number]
export type EventInput = z.infer<typeof eventSchema>

export interface EventItem extends EventInput { id: string }
export interface PublicEvent extends EventItem { remaining: number }
export interface AdminEvent extends EventItem { registered: number }

export interface Registration {
  id: string
  eventId: string
  name: string
  email: string
  needs: AccessNeed[]
  note: string
  createdAt: string
}

export interface Pledge {
  id: string
  name: string
  text: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

export interface Overview {
  registrations: number
  capacity: number
  events: number
  pledgesPending: number
  pledgesApproved: number
  fill: { id: string; title: string; registered: number; capacity: number }[]
  needs: { need: string; count: number }[]
}
