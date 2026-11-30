import { ACCESS_NEEDS, type Overview } from '#shared/schemas'

export default defineEventHandler(async (event): Promise<Overview> => {
  await requireAdmin(event)
  const db = await readDb()
  const fill = [...db.events]
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map(e => ({
      id: e.id,
      title: e.title,
      capacity: e.capacity,
      registered: db.registrations.filter(r => r.eventId === e.id).length,
    }))
  return {
    registrations: db.registrations.length,
    capacity: db.events.reduce((sum, e) => sum + e.capacity, 0),
    events: db.events.length,
    pledgesPending: db.pledges.filter(p => p.status === 'pending').length,
    pledgesApproved: db.pledges.filter(p => p.status === 'approved').length,
    fill,
    needs: ACCESS_NEEDS
      .map(need => ({ need, count: db.registrations.filter(r => r.needs.includes(need)).length }))
      .sort((a, b) => b.count - a.count),
  }
})
