<script setup lang="ts">
import type { Pledge } from '#shared/schemas'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Sözler' })

const { data: pledges, refresh } = await useFetch<Pledge[]>('/api/admin/pledges', { default: () => [] })

const tabs = [
  { value: 'pending', label: 'Onay bekleyen' },
  { value: 'approved', label: 'Yayında' },
  { value: 'rejected', label: 'Reddedilen' },
] as const
const tab = ref<Pledge['status']>('pending')
const status = ref('')
const visible = computed(() => pledges.value.filter(p => p.status === tab.value))
const countOf = (s: Pledge['status']) => pledges.value.filter(p => p.status === s).length

async function setStatus(p: Pledge, next: Pledge['status'], message: string) {
  try {
    await $fetch(`/api/admin/pledges/${p.id}`, { method: 'PATCH', body: { status: next } })
    status.value = message
    await refresh()
  }
  catch (e) {
    status.value = errorMessage(e)
  }
}
</script>

<template>
  <div>
    <AdminHead title="Sözler" hint="Sözler onaylanmadan sitede görünmez." />
    <div class="chips" role="group" aria-label="Duruma göre filtrele">
      <button v-for="t in tabs" :key="t.value" class="chip" type="button" :aria-pressed="tab === t.value" @click="tab = t.value">
        {{ t.label }} ({{ countOf(t.value) }})
      </button>
    </div>
    <p class="ok msg" role="status">{{ status }}</p>
    <ul class="list">
      <li v-for="p in visible" :key="p.id">
        <div>
          <p class="quote">{{ p.text }}</p>
          <p class="hint">{{ p.name }} · {{ formatDateTime(p.createdAt) }}</p>
        </div>
        <div class="acts">
          <button v-if="p.status !== 'approved'" class="btn small" type="button" @click="setStatus(p, 'approved', 'Söz yayına alındı.')">Onayla<span class="sr">: {{ p.text }}</span></button>
          <button v-if="p.status !== 'rejected'" class="btn danger small" type="button" @click="setStatus(p, 'rejected', 'Söz reddedildi.')">Reddet<span class="sr">: {{ p.text }}</span></button>
        </div>
      </li>
      <li v-if="!visible.length" class="empty">Bu sekmede söz yok.</li>
    </ul>
  </div>
</template>

<style scoped>
.msg { min-height: 1.7em; margin-block: .75rem; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: .75rem; }
.list li { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; padding: 1.25rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r); }
.quote { font-family: var(--display); font-size: 1.2rem; font-weight: 600; line-height: 1.3; }
.acts { display: flex; gap: .5rem; }
</style>
