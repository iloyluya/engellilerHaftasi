<script setup lang="ts">
import { ACCESS_NEEDS, EVENT_FORMATS } from '#shared/constants'
import type { AdminEvent, EventInput } from '#shared/schemas'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Etkinlikler' })

const { data: events, refresh } = await useFetch<AdminEvent[]>('/api/admin/events', { default: () => [] })

const dialog = ref<HTMLDialogElement>()
const editingId = ref<string | null>(null)
const error = ref('')
const status = ref('')
const busy = ref(false)

type Form = Omit<EventInput, 'startsAt'> & { startsAt: string }
const blank = (): Form => ({
  title: '', summary: '', category: '', startsAt: '', location: '', format: 'Yüz yüze', capacity: 50, access: [], published: true,
})
const form = reactive<Form>(blank())

// datetime-local alanı tarayıcının yerel saatini bekler.
function toLocalInput(iso: string) {
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

function openForm(item?: AdminEvent) {
  editingId.value = item?.id ?? null
  error.value = ''
  Object.assign(form, blank(), item ? { ...item, access: [...item.access], startsAt: toLocalInput(item.startsAt) } : {})
  dialog.value?.showModal()
}

async function save() {
  busy.value = true
  error.value = ''
  const { title, summary, category, location, format, capacity, access, published } = form
  const body = { title, summary, category, location, format, capacity, access, published, startsAt: new Date(form.startsAt).toISOString() }
  try {
    if (editingId.value) await $fetch(`/api/admin/events/${editingId.value}`, { method: 'PUT', body })
    else await $fetch('/api/admin/events', { method: 'POST', body })
    dialog.value?.close()
    status.value = `${title} kaydedildi.`
    await refresh()
  }
  catch (e) {
    error.value = errorMessage(e)
  }
  finally {
    busy.value = false
  }
}

async function remove(item: AdminEvent) {
  const extra = item.registered ? ` ${item.registered} kayıt da silinecek.` : ''
  if (!window.confirm(`“${item.title}” silinsin mi?${extra} Bu işlem geri alınamaz.`)) return
  try {
    await $fetch(`/api/admin/events/${item.id}`, { method: 'DELETE' })
    status.value = `${item.title} silindi.`
    await refresh()
  }
  catch (e) {
    status.value = errorMessage(e)
  }
}
</script>

<template>
  <div>
    <AdminHead title="Etkinlikler" :hint="`${events.length} etkinlik`">
      <button class="btn" type="button" @click="openForm()">Yeni etkinlik</button>
    </AdminHead>
    <p class="ok" role="status">{{ status }}</p>

    <div class="table-wrap" tabindex="0" role="region" aria-label="Etkinlik tablosu">
      <table>
        <thead><tr><th>Etkinlik</th><th>Tarih</th><th>Doluluk</th><th>Durum</th><th><span class="sr">İşlemler</span></th></tr></thead>
        <tbody>
          <tr v-for="e in events" :key="e.id">
            <td><strong>{{ e.title }}</strong><br><span class="hint">{{ e.category }} · {{ e.location }}</span></td>
            <td>{{ formatDateTime(e.startsAt) }}</td>
            <td>{{ e.registered }} / {{ e.capacity }}</td>
            <td>{{ e.published ? 'Yayında' : 'Taslak' }}</td>
            <td class="actions">
              <button class="btn ghost small" type="button" @click="openForm(e)">Düzenle<span class="sr">: {{ e.title }}</span></button>
              <button class="btn danger small" type="button" @click="remove(e)">Sil<span class="sr">: {{ e.title }}</span></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <dialog ref="dialog" aria-labelledby="event-form-title">
      <div class="dialog-head">
        <h2 id="event-form-title">{{ editingId ? 'Etkinliği düzenle' : 'Yeni etkinlik' }}</h2>
        <button class="btn ghost small" type="button" @click="dialog?.close()">Kapat</button>
      </div>
      <form class="stack" @submit.prevent="save">
        <div class="field"><label for="f-title">Başlık</label><input id="f-title" v-model="form.title" class="input" required minlength="3" maxlength="100"></div>
        <div class="field"><label for="f-summary">Özet</label><textarea id="f-summary" v-model="form.summary" class="input" required minlength="10" maxlength="280" /></div>
        <div class="field"><label for="f-category">Kategori</label><input id="f-category" v-model="form.category" class="input" required maxlength="30"></div>
        <div class="field"><label for="f-date">Tarih ve saat</label><input id="f-date" v-model="form.startsAt" class="input" type="datetime-local" required></div>
        <div class="field"><label for="f-location">Yer</label><input id="f-location" v-model="form.location" class="input" required maxlength="100"></div>
        <div class="field">
          <label for="f-format">Biçim</label>
          <select id="f-format" v-model="form.format" class="input"><option v-for="f in EVENT_FORMATS" :key="f">{{ f }}</option></select>
        </div>
        <div class="field"><label for="f-capacity">Kontenjan</label><input id="f-capacity" v-model.number="form.capacity" class="input" type="number" min="1" max="100000" required></div>
        <fieldset>
          <legend>Erişim olanakları</legend>
          <label v-for="need in ACCESS_NEEDS" :key="need" class="check"><input v-model="form.access" type="checkbox" :value="need"><span>{{ need }}</span></label>
        </fieldset>
        <label class="check"><input v-model="form.published" type="checkbox"><span>Sitede yayınla</span></label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button class="btn" type="submit" :disabled="busy">{{ busy ? 'Kaydediliyor…' : 'Kaydet' }}</button>
      </form>
    </dialog>
  </div>
</template>
