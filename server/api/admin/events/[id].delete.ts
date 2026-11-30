export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')
  await mutateDb((db) => {
    if (!db.events.some(e => e.id === id)) throw createError({ statusCode: 404, message: 'Etkinlik bulunamadı.' })
    db.events = db.events.filter(e => e.id !== id)
    db.registrations = db.registrations.filter(r => r.eventId !== id)
  })
  return { ok: true }
})
