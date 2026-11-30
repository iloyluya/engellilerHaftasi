export default defineEventHandler(async () => {
  const db = await readDb()
  const approved = db.pledges
    .filter(p => p.status === 'approved')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  return {
    total: approved.length,
    items: approved.slice(0, 24).map(({ id, name, text }) => ({ id, name, text })),
  }
})
