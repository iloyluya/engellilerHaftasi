import { randomUUID } from 'node:crypto'
import type { EventItem, Pledge, Registration } from '#shared/schemas'
import type { Db } from './db'

// Tüm başlangıç verileri örnektir; gerçek program ve kişiler değildir.
const events: EventItem[] = [
  { id: 'acilis', title: 'Açılış: Engel İnsanda Değil, Tasarımda', summary: 'Haftanın açılışında engelli hakları savunucuları ve tasarımcılar erişilebilir kent için aynı sahnede buluşuyor.', category: 'Söyleşi', startsAt: '2027-05-10T07:00:00.000Z', location: 'Kültür Merkezi, Ana Salon', format: 'Karma', capacity: 200, access: ['Türk İşaret Dili tercümanı', 'Canlı altyazı', 'Tekerlekli sandalye erişimi'], published: true },
  { id: 'isaret-dili', title: 'Bir Saatte Türk İşaret Dili', summary: 'Selamlaşma, tanışma ve günlük ifadeleri Türk İşaret Dili kullanan eğitmenlerle uygulayarak öğrenin.', category: 'Atölye', startsAt: '2027-05-11T11:00:00.000Z', location: 'Kampüs Atölye 2', format: 'Yüz yüze', capacity: 30, access: ['Türk İşaret Dili tercümanı', 'Tekerlekli sandalye erişimi'], published: true },
  { id: 'yuruyus', title: 'Erişilebilirlik Yürüyüşü', summary: 'Kent merkezindeki rampa, hissedilebilir yüzey ve geçişleri birlikte inceleyip belediyeye sunulacak bir rapor hazırlıyoruz.', category: 'Saha', startsAt: '2027-05-12T08:00:00.000Z', location: 'Cumhuriyet Meydanı', format: 'Yüz yüze', capacity: 60, access: ['Türk İşaret Dili tercümanı', 'Tekerlekli sandalye erişimi', 'Sesli betimleme'], published: true },
  { id: 'web', title: 'Herkes İçin Web: WCAG Atölyesi', summary: 'Klavye gezintisi, ekran okuyucu testi ve renk kontrastıyla kendi projenizde hızlı bir erişilebilirlik denetimi yapın.', category: 'Teknoloji', startsAt: '2027-05-13T15:00:00.000Z', location: 'Çevrim içi', format: 'Çevrim içi', capacity: 150, access: ['Canlı altyazı', 'Türk İşaret Dili tercümanı'], published: true },
  { id: 'istihdam', title: 'İstihdamda Eşit Fırsat Masası', summary: 'İşverenler ve engelli çalışanlar makul uyumlaştırmanın işe alımda ve günlük işte nasıl uygulandığını konuşuyor.', category: 'Panel', startsAt: '2027-05-14T10:00:00.000Z', location: 'Ticaret Odası Konferans Salonu', format: 'Karma', capacity: 90, access: ['Canlı altyazı', 'Tekerlekli sandalye erişimi', 'Braille / büyük punto materyal'], published: true },
  { id: 'sergi', title: 'Dokun, Dinle, Hisset Sergisi', summary: 'Dokunsal eserler, sesli betimlemeler ve sessiz saatlerle her duyuya açık bir sanat deneyimi.', category: 'Sanat', startsAt: '2027-05-15T09:00:00.000Z', location: 'Şehir Sanat Galerisi', format: 'Yüz yüze', capacity: 120, access: ['Sesli betimleme', 'Braille / büyük punto materyal', 'Sessiz alan', 'Tekerlekli sandalye erişimi'], published: true },
  { id: 'kapanis', title: 'Kapanış: Herkesin Festivali', summary: 'Karma ekiplerle spor, konser ve sokak oyunları. Haftanın sözlerini birlikte duvara yazıyoruz.', category: 'Festival', startsAt: '2027-05-16T12:00:00.000Z', location: 'Kent Parkı', format: 'Yüz yüze', capacity: 500, access: ['Türk İşaret Dili tercümanı', 'Tekerlekli sandalye erişimi', 'Sessiz alan'], published: true },
]

function ago(days: number) {
  return new Date(Date.now() - days * 86_400_000).toISOString()
}

const pledge = (name: string, text: string, status: Pledge['status'], days: number): Pledge => ({
  id: randomUUID(), name, text, status, createdAt: ago(days),
})

const registration = (eventId: string, name: string, needs: Registration['needs'], days: number): Registration => ({
  id: randomUUID(),
  eventId,
  name,
  email: `${name.split(' ')[0]!.toLowerCase().replace(/[^a-z]/g, '')}${days}@example.com`,
  needs,
  note: '',
  createdAt: ago(days),
})

export function seed(): Db {
  return {
    events,
    pledges: [
      pledge('Örnek Kullanıcı', 'Sunumlarımın hepsine altyazı ekleyeceğim.', 'approved', 5),
      pledge('Kampüs Topluluğu', 'Etkinliklerimizi planlarken erişimi en başta soracağız.', 'approved', 4),
      pledge('Yazılım Ekibi', 'Her sürümü yalnızca klavyeyle de test edeceğiz.', 'approved', 4),
      pledge('Mahalle Gönüllüleri', 'Kaldırımdaki rampaların önüne araç park etmeyeceğim, edeni de uyaracağım.', 'approved', 3),
      pledge('Tasarım Kulübü', 'Paylaştığımız her görsele alternatif metin yazacağız.', 'approved', 2),
      pledge('Örnek Öğrenci', 'Bu dönem Türk İşaret Dili ile selam vermeyi öğreneceğim.', 'approved', 1),
      pledge('Örnek Gönüllü', 'Hissedilebilir yüzeyleri kapatan engelleri belediyeye bildireceğim.', 'pending', 1),
      pledge('Örnek Yazar', 'Haberlerimde engelli bireyleri kahraman değil, hak sahibi olarak anlatacağım.', 'pending', 0),
    ],
    registrations: [
      registration('acilis', 'Örnek Kişi A', ['Canlı altyazı'], 6),
      registration('acilis', 'Örnek Kişi B', ['Türk İşaret Dili tercümanı'], 5),
      registration('acilis', 'Örnek Kişi C', [], 4),
      registration('isaret-dili', 'Örnek Kişi D', ['Tekerlekli sandalye erişimi'], 4),
      registration('isaret-dili', 'Örnek Kişi E', [], 3),
      registration('yuruyus', 'Örnek Kişi F', ['Tekerlekli sandalye erişimi', 'Sesli betimleme'], 3),
      registration('web', 'Örnek Kişi G', ['Canlı altyazı'], 2),
      registration('web', 'Örnek Kişi H', ['Canlı altyazı'], 2),
      registration('sergi', 'Örnek Kişi J', ['Sessiz alan'], 1),
      registration('kapanis', 'Örnek Kişi K', ['Tekerlekli sandalye erişimi'], 1),
    ],
  }
}
