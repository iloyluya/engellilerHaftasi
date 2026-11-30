<script setup lang="ts">
const barriers = [
  { id: 'car', short: 'Kaldırımdaki araç', fix: 'Aracı kaldır, hissedilebilir yol aç', done: 'Kaldırım açıldı, hissedilebilir yüzey kesintisiz.' },
  { id: 'ramp', short: 'Girişteki merdiven', fix: 'Rampa yap', done: 'Binaya rampayla herkes girebiliyor.' },
  { id: 'screen', short: 'Sessiz duyuru ekranı', fix: 'Altyazı ve işaret dili ekle', done: 'Duyurular altyazılı ve işaret dilinde.' },
  { id: 'signal', short: 'Sessiz trafik ışığı', fix: 'Sesli sinyal ekle', done: 'Yaya geçidi artık sesle de haber veriyor.' },
  { id: 'bus', short: 'Basamaklı otobüs', fix: 'Alçak tabanlı yap', done: 'Otobüs alçaldı, rampası açıldı.' },
] as const
type Id = (typeof barriers)[number]['id']

const fixed = reactive<Record<Id, boolean>>({ car: false, ramp: false, screen: false, signal: false, bus: false })
const lastChange = ref('')

const count = computed(() => barriers.filter(b => fixed[b.id]).length)
const percent = computed(() => count.value * 20)
const allDone = computed(() => count.value === barriers.length)

// Tekerlekli sandalye kullanan kişi, yolu açıldıkça ilerler.
const walker = computed(() => {
  if (!fixed.car) return 'translate(610px, 0px)'
  if (!fixed.ramp) return 'translate(345px, 0px)'
  return 'translate(185px, -40px)'
})

function toggle(id: Id) {
  fixed[id] = !fixed[id]
  const barrier = barriers.find(b => b.id === id)!
  lastChange.value = `${fixed[id] ? barrier.done : `${barrier.short} geri geldi.`} Sokak yüzde ${percent.value} erişilebilir.`
}

function reset() {
  for (const b of barriers) fixed[b.id] = false
  lastChange.value = 'Sokak başa döndü.'
}

const description = computed(() => {
  const open = barriers.filter(b => !fixed[b.id]).map(b => b.short.toLowerCase())
  return open.length
    ? `Bir sokak çizimi. Kalan engeller: ${open.join(', ')}.`
    : 'Bir sokak çizimi. Tüm engeller kalktı; tekerlekli sandalye kullanan kişi rampadan binaya girdi.'
})
</script>

<template>
  <section id="sokak" class="section" aria-labelledby="sokak-title">
    <div class="wrap">
      <p class="eyebrow">Etkileşimli deneyim</p>
      <h2 id="sokak-title" class="title">Değişmesi gereken insan değil, sokak.</h2>
      <p class="lead">Beş engeli tek tek kaldırın. Sokak renklenir, yol açılır ve kimseden uyum sağlaması beklenmez.</p>

      <div class="layout">
        <figure class="stage" :style="{ '--sat': 0.1 + count * 0.18 }">
          <svg viewBox="0 0 960 420" role="img" :aria-label="description">
            <g class="scene">
              <rect width="960" height="420" fill="#bfe3f2" />
              <circle cx="830" cy="70" r="38" fill="#eede77" />

              <!-- Bina -->
              <rect x="40" y="50" width="240" height="250" fill="#cf7280" />
              <g fill="#fdf5e6">
                <rect x="70" y="80" width="44" height="52" rx="3" /><rect x="138" y="80" width="44" height="52" rx="3" /><rect x="206" y="80" width="44" height="52" rx="3" />
              </g>
              <rect x="150" y="165" width="60" height="95" rx="3" fill="#fdf5e6" stroke="#14161a" stroke-width="4" />
              <circle cx="160" cy="215" r="4" fill="#14161a" />
              <rect x="40" y="260" width="170" height="40" fill="#8d4553" />

              <!-- Merdiven / rampa -->
              <g class="fade" :class="{ off: fixed.ramp }" fill="#6f7680">
                <rect x="210" y="260" width="24" height="40" /><rect x="234" y="270" width="24" height="30" /><rect x="258" y="280" width="24" height="20" /><rect x="282" y="290" width="24" height="10" />
              </g>
              <g class="fade" :class="{ off: !fixed.ramp }">
                <polygon points="210,260 345,300 210,300" fill="#3bb07d" />
                <path d="M214 236 335 272M214 236v24M275 254v28M335 272v26" fill="none" stroke="#14161a" stroke-width="4" stroke-linecap="round" />
              </g>

              <!-- Duyuru ekranı -->
              <rect x="444" y="200" width="10" height="100" fill="#4a4f58" />
              <rect x="375" y="95" width="150" height="110" rx="8" fill="#14161a" />
              <g class="fade" :class="{ off: fixed.screen }">
                <path d="M432 138h13l16-13v42l-16-13h-13z" fill="#6f7680" />
                <path d="m472 138 14 16m0-16-14 16" stroke="#cf7280" stroke-width="4" stroke-linecap="round" />
              </g>
              <g class="fade" :class="{ off: !fixed.screen }">
                <circle cx="415" cy="128" r="12" fill="#e7b58f" />
                <path d="M398 172c1-20 33-20 34 0z" fill="#7bc2e0" />
                <path d="M398 150l-12-12M432 150l14-14" stroke="#e7b58f" stroke-width="6" stroke-linecap="round" />
                <rect x="450" y="118" width="62" height="8" rx="4" fill="#eede77" />
                <rect x="450" y="134" width="50" height="8" rx="4" fill="#fff" />
                <rect x="450" y="150" width="58" height="8" rx="4" fill="#fff" />
              </g>

              <!-- Kaldırım ve yol -->
              <rect y="300" width="960" height="42" fill="#d9d4c7" />
              <rect y="342" width="960" height="78" fill="#3b3f47" />
              <g fill="#f3f0e8"><rect x="30" y="378" width="60" height="6" /><rect x="130" y="378" width="60" height="6" /><rect x="230" y="378" width="60" height="6" /><rect x="330" y="378" width="60" height="6" /></g>
              <g class="fade" :class="{ off: !fixed.car }" fill="#d9a400">
                <rect v-for="i in 34" :key="i" :x="(i - 1) * 28 + 2" y="318" width="20" height="10" rx="2" />
              </g>

              <!-- Trafik ışığı -->
              <rect x="668" y="170" width="8" height="130" fill="#4a4f58" />
              <rect x="652" y="110" width="40" height="76" rx="8" fill="#14161a" />
              <circle cx="672" cy="130" r="10" fill="#cf7280" /><circle cx="672" cy="165" r="10" fill="#3bb07d" />
              <g class="fade" :class="{ off: !fixed.signal }" fill="none" stroke="#14161a" stroke-width="5" stroke-linecap="round">
                <path d="M704 136c9 9 9 22 0 31" /><path d="M716 124c17 16 17 39 0 55" />
              </g>

              <!-- Kişi -->
              <g class="walker" :style="{ transform: walker }">
                <circle cx="6" cy="251" r="10" fill="#14161a" />
                <path d="M2 264h12l3 22h14v8H10z" fill="#14161a" />
                <circle cx="12" cy="290" r="11" fill="none" stroke="#14161a" stroke-width="4" />
              </g>

              <!-- Araç: kaldırımdan yola iner -->
              <g class="car" :class="{ moved: fixed.car }">
                <path d="M395 300q5-34 40-36h48q28 2 44 36z" fill="#7bc2e0" />
                <rect x="382" y="298" width="158" height="26" rx="10" fill="#4f93b1" />
                <circle cx="418" cy="326" r="12" fill="#14161a" /><circle cx="506" cy="326" r="12" fill="#14161a" />
              </g>

              <!-- Otobüs -->
              <g class="bus" :class="{ kneel: fixed.bus }">
                <rect x="730" y="208" width="225" height="130" rx="12" fill="#3bb07d" />
                <rect x="772" y="226" width="42" height="42" rx="4" fill="#e4f4fb" /><rect x="826" y="226" width="42" height="42" rx="4" fill="#e4f4fb" /><rect x="880" y="226" width="42" height="42" rx="4" fill="#e4f4fb" />
                <rect x="740" y="226" width="26" height="100" rx="3" fill="#14161a" />
                <circle cx="800" cy="340" r="17" fill="#14161a" /><circle cx="908" cy="340" r="17" fill="#14161a" />
              </g>
              <rect class="fade" :class="{ off: fixed.bus }" x="736" y="334" width="34" height="9" fill="#6f7680" />
              <polygon class="fade" :class="{ off: !fixed.bus }" points="740,332 768,332 722,346" fill="#eede77" />
            </g>
          </svg>
        </figure>

        <div class="controls">
          <div class="score" aria-hidden="true">
            <strong>%{{ percent }}</strong>
            <span>erişilebilir</span>
          </div>
          <div class="meter" aria-hidden="true"><i :style="{ width: `${percent}%` }" /></div>
          <ul class="list">
            <li v-for="b in barriers" :key="b.id">
              <button class="item" type="button" :aria-pressed="fixed[b.id]" @click="toggle(b.id)">
                <span class="tick" aria-hidden="true">{{ fixed[b.id] ? '✓' : '' }}</span>
                <span>
                  <strong>{{ b.short }}</strong>
                  <small>{{ fixed[b.id] ? b.done : b.fix }}</small>
                </span>
              </button>
            </li>
          </ul>
          <p class="sr" role="status">{{ lastChange }}</p>
        </div>
      </div>

      <Transition name="pop">
        <div v-if="allDone" class="win">
          <p>İnsan aynı kaldı. <strong>Sokak değişti.</strong></p>
          <button class="btn ghost small" type="button" @click="reset">Başa dön</button>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(19rem, 1fr); gap: 1.5rem; margin-top: 2.5rem; align-items: start; }
.stage { margin: 0; border-radius: var(--r); overflow: hidden; border: 2px solid var(--ink); position: sticky; top: 5.5rem; }
svg { display: block; width: 100%; height: auto; }
.scene { filter: saturate(var(--sat)); transition: filter .6s ease; }
.fade { transition: opacity .45s ease; }
.fade.off { opacity: 0; }
.walker { transition: transform 1.1s cubic-bezier(.4, 0, .2, 1); }
.car { transition: transform .8s cubic-bezier(.4, 0, .2, 1); }
.car.moved { transform: translate(0, 66px); }
.bus { transition: transform .5s ease; }
.bus.kneel { transform: translateY(6px); }

.score { display: flex; align-items: baseline; gap: .5rem; }
.score strong { font-family: var(--display); font-size: 3.5rem; line-height: 1; font-weight: 800; font-variant-numeric: tabular-nums; }
.score span { color: var(--muted); font-weight: 600; }
.meter { height: 10px; background: var(--surface-2); border-radius: 999px; overflow: hidden; margin-block: .75rem 1rem; border: 1px solid var(--line); }
.meter i { display: block; height: 100%; background: var(--accent); border-radius: 999px; transition: width .4s ease; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: .5rem; }
.item {
  display: flex; gap: .8rem; align-items: flex-start; width: 100%; padding: .7rem .85rem; text-align: left;
  background: var(--surface); border: 2px solid var(--line); border-radius: 12px; cursor: pointer;
  transition: border-color .15s ease, transform .15s ease;
}
.item:hover { border-color: var(--ink); transform: translateX(3px); }
.item[aria-pressed='true'] { border-color: var(--accent); }
.item strong { display: block; line-height: 1.3; }
.item small { display: block; color: var(--muted); font-size: .92rem; line-height: 1.35; margin-top: .15rem; }
.tick { flex: none; display: grid; place-items: center; width: 1.6rem; height: 1.6rem; margin-top: .1rem; border: 2px solid var(--muted); border-radius: 50%; font-weight: 800; font-size: .9rem; }
.item[aria-pressed='true'] .tick { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }

.win { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; margin-top: 1.5rem; padding: 1.25rem 1.5rem; border: 2px solid var(--ink); border-radius: var(--r); background: var(--surface); }
.win p { font-family: var(--display); font-size: clamp(1.5rem, 3.5vw, 2.25rem); font-weight: 700; line-height: 1.15; }
.pop-enter-active { transition: opacity .3s ease, transform .3s ease; }
.pop-enter-from { opacity: 0; transform: translateY(10px); }

@media (max-width: 60rem) {
  .layout { grid-template-columns: minmax(0, 1fr); }
  .stage { top: .5rem; z-index: 5; }
}
</style>
