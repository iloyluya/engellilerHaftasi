import type { AdminEvent } from '#shared/schemas'

export default defineEventHandler(async (event): Promise<AdminEvent[]> => {
  await requireAdmin(event)
  const db = await readDb()
  return [...db.events]
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map(e => ({ ...e, registered: db.registrations.filter(r => r.eventId === e.id).length }))
})
