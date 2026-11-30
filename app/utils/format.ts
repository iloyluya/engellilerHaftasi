const TZ = 'Europe/Istanbul'

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat('tr-TR', { day: 'numeric', timeZone: TZ }).format(new Date(iso))
export const formatMonth = (iso: string) =>
  new Intl.DateTimeFormat('tr-TR', { month: 'long', timeZone: TZ }).format(new Date(iso))
export const formatWeekdayTime = (iso: string) =>
  new Intl.DateTimeFormat('tr-TR', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone: TZ }).format(new Date(iso))
export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short', timeZone: TZ }).format(new Date(iso))

export function errorMessage(error: unknown) {
  const e = error as { data?: { message?: string } }
  return e?.data?.message ?? 'Bir sorun oluştu. Lütfen tekrar deneyin.'
}
