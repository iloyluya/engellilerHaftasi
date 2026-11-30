import { pledgeStatusSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')
  const { status } = await parseBody(event, pledgeStatusSchema)
  return mutateDb((db) => {
    const pledge = db.pledges.find(p => p.id === id)
    if (!pledge) throw createError({ statusCode: 404, message: 'Söz bulunamadı.' })
    pledge.status = status
    return pledge
  })
})
