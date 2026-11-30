<script setup lang="ts">
import type { Overview } from '#shared/schemas'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Genel bakış' })

const { data } = await useFetch<Overview>('/api/admin/overview')

const maxNeed = computed(() => Math.max(1, ...(data.value?.needs.map(n => n.count) ?? [])))
const pct = (value: number, total: number) => (total ? Math.min(100, (value / total) * 100) : 0)
</script>

<template>
  <div v-if="data">
    <AdminHead title="Genel bakış" hint="Örnek verilerle başlar; yeni kayıtlar anında buraya yansır." />

    <dl class="tiles">
      <div><dt>Toplam kayıt</dt><dd>{{ data.registrations }}</dd></div>
      <div><dt>Etkinlik</dt><dd>{{ data.events }}</dd></div>
      <div><dt>Yayındaki söz</dt><dd>{{ data.pledgesApproved }}</dd></div>
      <div class="alert">
        <dt>Onay bekleyen söz</dt>
        <dd>
          {{ data.pledgesPending }}
          <NuxtLink v-if="data.pledgesPending" to="/yonetim/sozler">İncele</NuxtLink>
        </dd>
      </div>
    </dl>

    <div class="charts">
      <section class="card" aria-labelledby="fill-title">
        <h2 id="fill-title">Etkinlik doluluğu</h2>
        <ul class="bars">
          <li v-for="e in data.fill" :key="e.id">
            <div class="row"><span>{{ e.title }}</span><strong>{{ e.registered }} / {{ e.capacity }}</strong></div>
            <div class="track" aria-hidden="true"><i :style="{ width: `${pct(e.registered, e.capacity)}%` }" /></div>
          </li>
        </ul>
      </section>
      <section class="card" aria-labelledby="needs-title">
        <h2 id="needs-title">Erişim ihtiyaçları</h2>
        <p class="hint">Hazırlık için kayıtlarda en çok istenen olanaklar.</p>
        <ul class="bars">
          <li v-for="n in data.needs" :key="n.need">
            <div class="row"><span>{{ n.need }}</span><strong>{{ n.count }}</strong></div>
            <div class="track" aria-hidden="true"><i :style="{ width: `${pct(n.count, maxNeed)}%` }" /></div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; margin: 0 0 1.5rem; }
.tiles > div { padding: 1.25rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r); }
.tiles .alert { border: 2px solid var(--ink); }
dt { color: var(--muted); font-weight: 600; font-size: .95rem; }
dd { margin: .2rem 0 0; font-family: var(--display); font-size: 2.75rem; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
.tiles a { display: block; margin-top: .6rem; font-family: var(--sans); font-size: 1rem; font-weight: 700; line-height: 1.4; }
.charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); gap: 1rem; }
.card { padding: 1.5rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r); }
h2 { font-size: 1.4rem; font-weight: 750; margin-bottom: .4rem; }
.bars { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: .9rem; }
.row { display: flex; justify-content: space-between; gap: 1rem; font-size: .95rem; line-height: 1.35; margin-bottom: .3rem; }
.row strong { white-space: nowrap; font-variant-numeric: tabular-nums; }
.track { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
:root[data-contrast='high'] .track { border: 1px solid #fff; }
.track i { display: block; height: 100%; background: var(--accent); border-radius: 0 4px 4px 0; }
</style>
