import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'
import type { z } from 'zod'

export async function parseBody<S extends z.ZodType>(event: H3Event, schema: S): Promise<z.output<S>> {
  const result = schema.safeParse(await readBody(event).catch(() => null))
  if (!result.success) {
    throw createError({ statusCode: 422, message: result.error.issues[0]?.message ?? 'Geçersiz veri.' })
  }
  return result.data
}

const hits = new Map<string, { count: number; reset: number }>()

export function rateLimit(event: H3Event, name: string, max: number, windowMs: number) {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k)
  const key = `${name}:${getRequestIP(event) ?? 'local'}`
  const hit = hits.get(key)
  if (!hit || hit.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs })
    return
  }
  if (++hit.count > max) {
    throw createError({ statusCode: 429, message: 'Çok fazla deneme yaptınız. Lütfen biraz sonra tekrar deneyin.' })
  }
}

function sessionConfig(event: H3Event) {
  const { sessionSecret } = useRuntimeConfig(event)
  if (sessionSecret.length < 32) {
    throw createError({ statusCode: 503, message: 'Sunucu yapılandırması eksik: NUXT_SESSION_SECRET.' })
  }
  return {
    name: 'eh_admin',
    password: sessionSecret,
    maxAge: 60 * 60 * 8,
    cookie: {
      httpOnly: true,
      sameSite: 'strict' as const,
      secure: getRequestProtocol(event, { xForwardedProto: true }) === 'https',
    },
  }
}

export const adminSession = (event: H3Event) => useSession<{ admin?: boolean }>(event, sessionConfig(event))

export async function requireAdmin(event: H3Event) {
  const session = await adminSession(event)
  if (!session.data.admin) throw createError({ statusCode: 401, message: 'Oturum açmanız gerekiyor.' })
}

const digest = (value: string) => createHash('sha256').update(value).digest()

export function passwordMatches(event: H3Event, candidate: string) {
  const { adminPassword } = useRuntimeConfig(event)
  if (!adminPassword) throw createError({ statusCode: 503, message: 'Sunucu yapılandırması eksik: NUXT_ADMIN_PASSWORD.' })
  return timingSafeEqual(digest(candidate), digest(adminPassword))
}
