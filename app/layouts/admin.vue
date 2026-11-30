<script setup lang="ts">
const panel = useA11yPanelOpen()
const links = [
  { to: '/yonetim', label: 'Genel bakış' },
  { to: '/yonetim/etkinlikler', label: 'Etkinlikler' },
  { to: '/yonetim/kayitlar', label: 'Kayıtlar' },
  { to: '/yonetim/sozler', label: 'Sözler' },
]

async function logout() {
  await $fetch('/api/admin/logout', { method: 'POST' })
  await navigateTo('/yonetim/giris')
}
</script>

<template>
  <div class="shell">
    <a class="skip" href="#panel">İçeriğe geç</a>
    <aside class="side">
      <BrandMark />
      <nav aria-label="Yönetim menüsü">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" exact-active-class="active">{{ l.label }}</NuxtLink>
      </nav>
      <div class="foot">
        <button class="btn ghost small" type="button" aria-haspopup="dialog" @click="panel = true">Erişilebilirlik</button>
        <button class="btn ghost small" type="button" @click="logout">Çıkış yap</button>
      </div>
    </aside>
    <main id="panel" class="main" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.shell { display: grid; grid-template-columns: 16rem minmax(0, 1fr); min-height: 100dvh; }
.side { display: flex; flex-direction: column; gap: 1.5rem; padding: 1.25rem; background: var(--surface); border-right: 1px solid var(--line); position: sticky; top: 0; height: 100dvh; }
nav { display: grid; gap: .25rem; }
nav a { display: flex; align-items: center; min-height: 2.75rem; padding-inline: .9rem; border-radius: 10px; color: var(--ink); font-weight: 600; text-decoration: none; }
nav a:hover { background: var(--surface-2); }
nav a.active { background: var(--ink); color: var(--bg); }
.foot { margin-top: auto; display: grid; gap: .5rem; }
.main { padding: clamp(1.25rem, 4vw, 2.75rem); min-width: 0; }
.main:focus { outline: none; }
@media (max-width: 52rem) {
  .shell { grid-template-columns: minmax(0, 1fr); }
  .side { position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--line); gap: .75rem; }
  nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .foot { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 0; }
}
</style>
