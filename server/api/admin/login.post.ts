import { loginSchema } from '#shared/schemas'

export default defineEventHandler(async (event) => {
  rateLimit(event, 'login', 8, 15 * 60_000)
  const { password } = await parseBody(event, loginSchema)
  if (!passwordMatches(event, password)) {
    throw createError({ statusCode: 401, message: 'Parola hatalı.' })
  }
  const session = await adminSession(event)
  await session.update({ admin: true })
  return { ok: true }
})
