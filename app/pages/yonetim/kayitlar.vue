<script setup lang="ts">
import type { Registration } from '#shared/schemas'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Kayıtlar' })

type Row = Registration & { eventTitle: string }
const { data: rows, refresh } = await useFetch<Row[]>('/api/admin/registrations', { default: () => [] })

const query = ref('')
const eventFilter = ref('')
const status = ref('')

const eventTitles = computed(() => [...new Set(rows.value.map(r => r.eventTitle))].sort((a, b) => a.localeCompare(b, 'tr')))
const visible = computed(() => {
  const q = query.value.trim().toLocaleLowerCase('tr')
  return rows.value.filter(r =>
    (!eventFilter.value || r.eventTitle === eventFilter.value)
    && (!q || `${r.name} ${r.email}`.toLocaleLowerCase('tr').includes(q)),
  )
})

async function remove(row: Row) {
  if (!window.confirm(`${row.name} kaydı silinsin mi? Bu işlem geri alınamaz.`)) return
  try {
    await $fetch(`/api/admin/registrations/${row.id}`, { method: 'DELETE' })
    status.value = `${row.name} kaydı silindi.`
    await refresh()
  }
  catch (e) {
    status.value = errorMessage(e)
  }
}
</script>

<template>
  <div>
    <AdminHead title="Kayıtlar" hint="Erişim ihtiyaçları kişisel veridir; yalnızca etkinlik hazırlığı için kullanın.">
      <a class="btn ghost" href="/api/admin/registrations.csv" download>CSV indir</a>
    </AdminHead>

    <div class="filters">
      <div class="field"><label for="q">Ad veya e-posta ara</label><input id="q" v-model="query" class="input" type="search"></div>
      <div class="field">
        <label for="ev">Etkinlik</label>
        <select id="ev" v-model="eventFilter" class="input">
          <option value="">Tümü</option>
          <option v-for="t in eventTitles" :key="t">{{ t }}</option>
        </select>
      </div>
    </div>
    <p class="hint" role="status">{{ status || `${visible.length} kayıt gösteriliyor` }}</p>

    <div class="table-wrap" tabindex="0" role="region" aria-label="Kayıt tablosu">
      <table>
        <thead><tr><th>Kişi</th><th>Etkinlik</th><th>Erişim ihtiyacı</th><th>Tarih</th><th><span class="sr">İşlemler</span></th></tr></thead>
        <tbody>
          <tr v-for="r in visible" :key="r.id">
            <td><strong>{{ r.name }}</strong><br><span class="hint">{{ r.email }}</span></td>
            <td>{{ r.eventTitle }}</td>
            <td>{{ r.needs.join(', ') || '—' }}<template v-if="r.note"><br><span class="hint">{{ r.note }}</span></template></td>
            <td>{{ formatDateTime(r.createdAt) }}</td>
            <td class="actions"><button class="btn danger small" type="button" @click="remove(r)">Sil<span class="sr">: {{ r.name }}</span></button></td>
          </tr>
          <tr v-if="!visible.length"><td colspan="5">Eşleşen kayıt yok.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: .75rem; }
.filters .field { flex: 1 1 16rem; }
.hint[role='status'] { margin-bottom: .75rem; }
</style>
