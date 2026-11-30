// Excel'de formül olarak çalışmasın diye tehlikeli başlangıçlar etkisizleştirilir.
function cell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value
  return `"${safe.replaceAll('"', '""')}"`
}

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = await readDb()
  const titles = new Map(db.events.map(e => [e.id, e.title]))
  const rows = db.registrations.map(r =>
    [titles.get(r.eventId) ?? '—', r.name, r.email, r.needs.join(' | '), r.note, r.createdAt].map(cell).join(';'),
  )
  const header = ['Etkinlik', 'Ad', 'E-posta', 'Erişim ihtiyaçları', 'Not', 'Kayıt tarihi'].map(cell).join(';')
  setResponseHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
  setResponseHeader(event, 'Content-Disposition', 'attachment; filename="kayitlar.csv"')
  return `﻿${[header, ...rows].join('\r\n')}`
})
