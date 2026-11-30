export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: [
    '@fontsource-variable/atkinson-hyperlegible-next/wght.css',
    '@fontsource-variable/bricolage-grotesque/wght.css',
    '@fontsource/opendyslexic/400.css',
    '~/assets/main.css',
  ],
  runtimeConfig: {
    adminPassword: '',
    sessionSecret: '',
  },
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s · Engeller Kalksın',
      meta: [
        { name: 'description', content: 'Engelliler Haftası: engel insanda değil, tasarımda. Etkinlikler, sokağı dönüştüren etkileşimli deneyim ve dayanışma duvarı.' },
        { name: 'theme-color', content: '#14161a' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // Boyama öncesi uygulanır: kullanıcı ayarları sayfa açılırken titremez.
      script: [{
        innerHTML: `try{var a=JSON.parse(localStorage.getItem('eh-a11y')||'{}'),r=document.documentElement;if(a.scale)r.style.fontSize=a.scale+'%';if(a.theme&&a.theme!=='system')r.dataset.theme=a.theme;if(a.contrast)r.dataset.contrast='high';if(a.dyslexia)r.dataset.font='dyslexia';if(a.motion)r.dataset.motion='off';if(a.underline)r.dataset.links='underline';if(a.spacing)r.dataset.spacing='wide'}catch(e){}`,
      }],
    },
  },
  nitro: {
    storage: {
      data: { driver: 'fs', base: './.data/kv' },
    },
  },
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
    '/yonetim/**': { ssr: false, headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/api/admin/**': { headers: { 'Cache-Control': 'no-store' } },
  },
})
