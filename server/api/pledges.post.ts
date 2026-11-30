import { pledgeSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  rateLimit(event, 'pledge', 5, 60_000)
  const input = await parseBody(event, pledgeSchema)
  await mutateDb((db) => {
    db.pledges.push({ id: newId(), ...input, status: 'pending', createdAt: new Date().toISOString() })
  })
  setResponseStatus(event, 201)
  return { ok: true }
})
