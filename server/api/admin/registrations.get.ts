export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = await readDb()
  const titles = new Map(db.events.map(e => [e.id, e.title]))
  return [...db.registrations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(r => ({ ...r, eventTitle: titles.get(r.eventId) ?? '—' }))
})
