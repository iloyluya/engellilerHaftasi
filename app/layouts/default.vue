<script setup lang="ts">
const panel = useA11yPanelOpen()
const { speaking, toggle, stop } = useReadAloud()
const canSpeak = ref(false)
onMounted(() => { canSpeak.value = 'speechSynthesis' in window })
onBeforeUnmount(stop)

const links = [
  { href: '#sokak', label: 'Sokak' },
  { href: '#program', label: 'Program' },
  { href: '#dil', label: 'Dil' },
  { href: '#duvar', label: 'Sözler' },
]
</script>

<template>
  <div>
    <a class="skip" href="#icerik">İçeriğe geç</a>
    <header class="top">
      <div class="wrap bar">
        <BrandMark />
        <nav aria-label="Ana menü" class="nav">
          <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
        </nav>
        <div class="tools">
          <button v-if="canSpeak" class="btn ghost small" type="button" :aria-pressed="speaking" @click="toggle">
            {{ speaking ? 'Durdur' : 'Dinle' }}
          </button>
          <button class="btn small" type="button" aria-haspopup="dialog" @click="panel = true">Erişilebilirlik</button>
        </div>
      </div>
    </header>
    <main id="icerik" tabindex="-1">
      <slot />
    </main>
    <footer class="foot">
      <div class="wrap foot-in">
        <div>
          <BrandMark />
        </div>
        <div>
          <p class="hint">Sosyal destek için: <a href="tel:183">Alo 183</a></p>
          <p><NuxtLink to="/yonetim">Yönetim paneli</NuxtLink></p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.top { position: sticky; top: 0; z-index: 20; background: var(--bg); border-bottom: 1px solid var(--line); }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding-block: .5rem; }
.nav { display: flex; gap: .25rem; }
.nav a { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .8rem; color: var(--ink); font-weight: 600; border-radius: 8px; text-decoration: none; }
.nav a:hover { background: var(--surface-2); }
.tools { display: flex; gap: .5rem; }
main:focus { outline: none; }
.foot { border-top: 1px solid var(--line); padding-block: 2.5rem; }
.foot-in { display: flex; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
.foot-in > div:first-child { max-width: 34rem; }
/* Telefonda ve yüksek yakınlaştırmada üst bar ekranı kapatmasın. */
@media (max-width: 52rem) {
  .top { position: static; }
  .nav { display: flex; order: 3; width: 100%; justify-content: space-between; }
}
</style>
