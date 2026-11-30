export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')
  await mutateDb((db) => {
    db.registrations = db.registrations.filter(r => r.id !== id)
  })
  return { ok: true }
})
