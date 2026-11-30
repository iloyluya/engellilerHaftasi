import { eventSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')
  const input = await parseBody(event, eventSchema)
  return mutateDb((db) => {
    const index = db.events.findIndex(e => e.id === id)
    if (index < 0) throw createError({ statusCode: 404, message: 'Etkinlik bulunamadı.' })
    const updated = { ...input, id: db.events[index]!.id }
    db.events[index] = updated
    return updated
  })
})
