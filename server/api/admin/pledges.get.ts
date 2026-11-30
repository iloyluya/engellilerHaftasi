export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = await readDb()
  return [...db.pledges].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})
