import type { PublicEvent } from '#shared/schemas'

export default defineEventHandler(async (): Promise<PublicEvent[]> => {
  const db = await readDb()
  return db.events
    .filter(e => e.published)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map(e => ({
      ...e,
      remaining: Math.max(0, e.capacity - db.registrations.filter(r => r.eventId === e.id).length),
    }))
})
