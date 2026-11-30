# Engeller Kalksın: Engelliler Haftası

Engelliler Haftası için hazırlanmış etkinlik ve farkındalık sitesi. Ana mesajı:
**"Engel insanda değil, tasarımda."**

## Neler var?

- **Etkileşimli sokak sahnesi:** Engellerin tasarımla nasıl kaldırılabileceğini gösteren deneyim
- **Etkinlikler ve kayıt:** Etkinlik listesi ve çevrim içi kayıt
- **Dayanışma duvarı:** Ziyaretçilerin söz (pledge) bırakabildiği duvar
- **Erişilebilirlik paneli:** Yazı boyutu, tema, yüksek kontrast, disleksi dostu yazı tipi,
  animasyonları kapatma, sesli okuma
- **Yönetim paneli:** Etkinlik ekleme / düzenleme, kayıtları görüntüleme ve CSV indirme, söz moderasyonu
- **Doğrulama:** Sunucu tarafında Zod şemaları
- **Uçtan uca testler** (Playwright)

## Teknolojiler

Nuxt 4, Vue 3, TypeScript, Zod, Playwright

## Çalıştırma

Gereksinim: Node.js

```bash
npm install
cp .env.example .env   # yönetici parolasını ve oturum anahtarını doldurun
npm run dev
```

Ardından tarayıcıda **http://localhost:3000** adresini açın. Yönetim paneli: `/yonetim`

## Ekran görüntüleri

![](docs/ekran-1.png)
![](docs/ekran-2.png)
![](docs/ekran-3.png)
