import { eventSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const input = await parseBody(event, eventSchema)
  const created = { id: newId(), ...input }
  await mutateDb((db) => { db.events.push(created) })
  setResponseStatus(event, 201)
  return created
})
