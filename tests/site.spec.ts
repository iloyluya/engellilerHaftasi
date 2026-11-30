import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

const password = /NUXT_ADMIN_PASSWORD=(.*)/.exec(readFileSync('.env', 'utf8'))![1]!.trim()

async function axe(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(' | ')}`)).toEqual([])
}

async function login(page: Page) {
  await page.goto('/yonetim/giris')
  await page.getByLabel('Parola').fill(password)
  await page.getByRole('button', { name: 'Giriş yap' }).click()
  await expect(page.getByRole('heading', { name: 'Genel bakış' })).toBeVisible()
}

for (const scheme of ['light', 'dark'] as const) {
  test(`ana sayfa axe denetiminden geçer (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
    await page.goto('/')
    await axe(page)
  })
}

test('mobil ana sayfa axe denetiminden geçer ve yatay taşmaz', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await axe(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})

test('yüksek kontrast axe denetiminden geçer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('eh-a11y', JSON.stringify({ contrast: true })))
  await page.reload()
  await axe(page)
})

test('sokak klavyeyle dönüştürülür', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  for (const name of ['Kaldırımdaki araç', 'Girişteki merdiven', 'Sessiz duyuru ekranı', 'Sessiz trafik ışığı', 'Basamaklı otobüs']) {
    const button = page.getByRole('button', { name })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(button).toHaveAttribute('aria-pressed', 'true')
  }
  await expect(page.getByText('Sokak değişti.')).toBeVisible()
})

test('etkinlik kaydı panele düşer, tekrar kayıt reddedilir', async ({ page }) => {
  const email = `test-${Date.now()}@example.com`
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /Kayıt ol.*Bir Saatte/ }).click()
  await page.getByLabel('Ad soyad').fill('Test Kişisi')
  await page.getByLabel('E-posta').fill(email)
  await page.getByLabel('Canlı altyazı').check()
  await page.getByLabel(/onaylıyorum/).check()
  await page.getByRole('button', { name: 'Kaydı tamamla' }).click()
  await expect(page.getByText('Kaydınız alındı')).toBeVisible()

  const duplicate = await page.request.post('/api/events/isaret-dili/register', {
    data: { name: 'Test Kişisi', email, consent: true },
  })
  expect(duplicate.status()).toBe(409)

  await login(page)
  await page.goto('/yonetim/kayitlar')
  await page.getByLabel('Ad veya e-posta ara').fill(email)
  await expect(page.getByRole('cell', { name: email })).toBeVisible()
  page.once('dialog', d => d.accept())
  await page.getByRole('button', { name: /Sil.*Test Kişisi/ }).click()
  await expect(page.getByText('Eşleşen kayıt yok.')).toBeVisible()
})

test('söz yalnızca onaydan sonra yayınlanır', async ({ page }) => {
  const text = `Test sözü ${Date.now()} altyazı ekleyeceğim`
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.getByLabel(/Bu hafta neyi/).fill(text)
  await page.getByLabel('Adınız').fill('Test')
  await page.getByRole('button', { name: 'Söz ver' }).click()
  await expect(page.getByText('Sözünüz alındı')).toBeVisible()
  await page.reload()
  await expect(page.getByText(text)).toHaveCount(0)

  await login(page)
  await page.goto('/yonetim/sozler')
  await page.getByRole('button', { name: new RegExp(`Onayla.*${text}`) }).click()
  await expect(page.getByText('Söz yayına alındı.')).toBeVisible()
  await page.goto('/')
  await expect(page.getByText(text)).toBeVisible()
})

test('panel oturum olmadan veri vermez', async ({ request }) => {
  for (const path of ['overview', 'registrations', 'registrations.csv', 'pledges', 'events']) {
    expect((await request.get(`/api/admin/${path}`)).status()).toBe(401)
  }
})

test('panel sayfaları axe denetiminden geçer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await login(page)
  for (const path of ['/yonetim', '/yonetim/etkinlikler', '/yonetim/kayitlar', '/yonetim/sozler']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await axe(page)
  }
})
