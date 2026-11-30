import { registrationSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  rateLimit(event, 'register', 10, 60_000)
  const id = getRouterParam(event, 'id')
  const { consent: _consent, ...input } = await parseBody(event, registrationSchema)

  const remaining = await mutateDb((db) => {
    const target = db.events.find(e => e.id === id && e.published)
    if (!target) throw createError({ statusCode: 404, message: 'Etkinlik bulunamadı.' })
    const existing = db.registrations.filter(r => r.eventId === target.id)
    if (existing.some(r => r.email === input.email)) {
      throw createError({ statusCode: 409, message: 'Bu e-posta adresiyle bu etkinliğe zaten kayıt olunmuş.' })
    }
    if (existing.length >= target.capacity) {
      throw createError({ statusCode: 409, message: 'Bu etkinliğin kontenjanı doldu.' })
    }
    db.registrations.push({ id: newId(), eventId: target.id, ...input, createdAt: new Date().toISOString() })
    return target.capacity - existing.length - 1
  })

  setResponseStatus(event, 201)
  return { remaining }
})
