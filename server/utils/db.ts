import { randomUUID } from 'node:crypto'
import type { EventItem, Pledge, Registration } from '#shared/schemas'
import { seed } from './seed'

export interface Db {
  events: EventItem[]
  registrations: Registration[]
  pledges: Pledge[]
}

const KEY = 'db.json'

export async function readDb(): Promise<Db> {
  const storage = useStorage<Db>('data')
  const existing = await storage.getItem(KEY)
  if (existing) return existing
  const initial = seed()
  await storage.setItem(KEY, initial)
  return initial
}

// Yazmalar sıraya alınır: aynı anda gelen iki kayıt kontenjanı aşamaz.
let queue: Promise<unknown> = Promise.resolve()

export function mutateDb<T>(fn: (db: Db) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb()
    const result = fn(db)
    await useStorage<Db>('data').setItem(KEY, db)
    return result
  })
  queue = run.catch(() => undefined)
  return run
}

export const newId = () => randomUUID()
