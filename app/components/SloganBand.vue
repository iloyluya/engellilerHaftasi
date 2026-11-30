<script setup lang="ts">
const slogans = [
  'Merdiven varsa rampa da olsun.',
  'Erişim lütuf değil, haktır.',
  'Bizsiz, bizim hakkımızda karar olmaz.',
  'Önce sor, sonra yardım et.',
  'Kaldırım herkesin.',
  'Herkes için tasarla, kimseyi geride bırakma.',
]
const index = ref(0)
const status = ref('')

function next() {
  index.value = (index.value + 1) % slogans.length
  status.value = ''
}

async function copy() {
  try {
    await navigator.clipboard.writeText(`${slogans[index.value]} #EngellerKalksın`)
    status.value = 'Kopyalandı'
  }
  catch {
    status.value = 'Kopyalanamadı, metni elle seçebilirsiniz'
  }
}
</script>

<template>
  <section class="slogan" aria-label="Haftanın sloganları">
    <div class="wrap inner">
      <Transition name="swap" mode="out-in">
        <p :key="index" class="text" aria-live="polite">{{ slogans[index] }}</p>
      </Transition>
      <div class="acts">
        <button class="btn" type="button" @click="next">Sıradaki slogan</button>
        <button class="btn line" type="button" @click="copy">Sloganı kopyala</button>
        <span role="status" class="done">{{ status }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slogan { background: var(--flag-gold); color: #14161a; }
.inner { padding-block: clamp(2.5rem, 6vw, 4rem); }
.text { font-family: var(--display); font-weight: 800; font-size: clamp(2rem, 6vw, 4.5rem); line-height: 1.05; letter-spacing: -.025em; min-height: 2.1em; text-wrap: balance; }
.acts { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; margin-top: 1.5rem; }
.btn { background: #14161a; color: var(--flag-gold); border-color: #14161a; }
.btn.line { background: transparent; color: #14161a; }
.done { font-weight: 700; }
.swap-enter-active, .swap-leave-active { transition: opacity .18s ease, transform .18s ease; }
.swap-enter-from { opacity: 0; transform: translateY(.4em); }
.swap-leave-to { opacity: 0; transform: translateY(-.4em); }
:root[data-contrast='high'] .slogan { background: #000; color: #fff; border-block: 2px solid #fff; }
:root[data-contrast='high'] .btn { background: #fff; color: #000; border-color: #fff; }
:root[data-contrast='high'] .btn.line { background: #000; color: #fff; }
</style>
