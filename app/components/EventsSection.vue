<script setup lang="ts">
import { ACCESS_NEEDS } from '#shared/constants'
import type { AccessNeed, PublicEvent } from '#shared/schemas'

const { data: events, refresh } = await useFetch<PublicEvent[]>('/api/events', { default: () => [] })

const filters = ref<AccessNeed[]>([])
function toggleFilter(need: AccessNeed) {
  filters.value = filters.value.includes(need) ? filters.value.filter(n => n !== need) : [...filters.value, need]
}
const visible = computed(() => events.value.filter(e => filters.value.every(f => e.access.includes(f))))

const dialog = ref<HTMLDialogElement>()
const selected = ref<PublicEvent | null>(null)
const blank = () => ({ name: '', email: '', needs: [] as AccessNeed[], note: '', consent: false })
const form = reactive(blank())
const error = ref('')
const success = ref('')
const busy = ref(false)

function openFor(item: PublicEvent) {
  selected.value = item
  Object.assign(form, blank())
  error.value = ''
  success.value = ''
  dialog.value?.showModal()
}

async function submit() {
  if (!selected.value || busy.value) return
  busy.value = true
  error.value = ''
  try {
    await $fetch(`/api/events/${selected.value.id}/register`, { method: 'POST', body: form })
    success.value = `Kaydınız alındı. ${selected.value.title} etkinliğinde görüşmek üzere.`
    await refresh()
  }
  catch (e) {
    error.value = errorMessage(e)
  }
  finally {
    busy.value = false
  }
}
</script>

<template>
  <section id="program" class="section band" aria-labelledby="program-title">
    <div class="wrap">
      <p class="eyebrow">Örnek program</p>
      <h2 id="program-title" class="title">Yedi gün, herkese açık.</h2>
      <p class="lead">İhtiyacınızı seçin, size uyan etkinlikleri görün. Burada listelenmeyen bir ihtiyacınız olursa kayıt notuna yazabilirsiniz.</p>

      <div class="chips filter" role="group" aria-label="Erişim olanağına göre filtrele">
        <button
          v-for="need in ACCESS_NEEDS" :key="need" class="chip" type="button"
          :aria-pressed="filters.includes(need)" @click="toggleFilter(need)"
        >{{ need }}</button>
      </div>
      <p class="hint" role="status">{{ visible.length }} etkinlik gösteriliyor</p>

      <ol class="events">
        <li v-for="item in visible" :key="item.id" class="event">
          <div class="when">
            <strong>{{ formatDay(item.startsAt) }}</strong>
            <span>{{ formatMonth(item.startsAt) }}</span>
          </div>
          <div class="body">
            <p class="meta">{{ item.category }} · {{ item.format }} · {{ formatWeekdayTime(item.startsAt) }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.summary }}</p>
            <p class="meta">{{ item.location }}</p>
            <ul class="tags" aria-label="Erişim olanakları">
              <li v-for="a in item.access" :key="a">{{ a }}</li>
            </ul>
          </div>
          <div class="act">
            <button class="btn" type="button" :disabled="item.remaining === 0" @click="openFor(item)">
              {{ item.remaining === 0 ? 'Kontenjan doldu' : 'Kayıt ol' }}<span class="sr">: {{ item.title }}</span>
            </button>
            <p class="hint">{{ item.remaining }} / {{ item.capacity }} yer boş</p>
          </div>
        </li>
      </ol>
      <p v-if="!visible.length" class="empty">Bu olanakların tümünü bir arada sunan etkinlik yok. Bir filtreyi kaldırmayı deneyin.</p>
    </div>

    <dialog ref="dialog" aria-labelledby="register-title">
      <div class="dialog-head">
        <h2 id="register-title">{{ selected?.title }}</h2>
        <button class="btn ghost small" type="button" @click="dialog?.close()">Kapat</button>
      </div>
      <div v-if="success" class="stack">
        <p class="ok" role="status">{{ success }}</p>
        <button class="btn" type="button" @click="dialog?.close()">Tamam</button>
      </div>
      <form v-else class="stack" @submit.prevent="submit">
        <div class="field">
          <label for="r-name">Ad soyad</label>
          <input id="r-name" v-model="form.name" class="input" required minlength="2" maxlength="80" autocomplete="name">
        </div>
        <div class="field">
          <label for="r-email">E-posta</label>
          <input id="r-email" v-model="form.email" class="input" type="email" required maxlength="120" autocomplete="email">
        </div>
        <fieldset>
          <legend>Erişim ihtiyaçlarınız (isteğe bağlı)</legend>
          <label v-for="need in ACCESS_NEEDS" :key="need" class="check">
            <input v-model="form.needs" type="checkbox" :value="need">
            <span>{{ need }}</span>
          </label>
        </fieldset>
        <div class="field">
          <label for="r-note">Eklemek istediğiniz (isteğe bağlı)</label>
          <textarea id="r-note" v-model="form.note" class="input" maxlength="300" />
        </div>
        <label class="check">
          <input v-model="form.consent" type="checkbox" required>
          <span>Bilgilerimin yalnızca etkinlik düzenlemek için kullanılmasını onaylıyorum.</span>
        </label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button class="btn" type="submit" :disabled="busy">{{ busy ? 'Gönderiliyor…' : 'Kaydı tamamla' }}</button>
      </form>
    </dialog>
  </section>
</template>

<style scoped>
.band { background: var(--surface); border-block: 1px solid var(--line); }
.filter { margin-top: 2rem; }
.hint[role='status'] { margin-top: .75rem; }
.events { list-style: none; margin: 1.5rem 0 0; padding: 0; }
.event { display: grid; grid-template-columns: 7rem minmax(0, 1fr) 11rem; gap: 1.5rem; padding-block: 1.75rem; border-top: 2px solid var(--ink); }
.when strong { display: block; font-family: var(--display); font-size: 4rem; font-weight: 800; line-height: .95; letter-spacing: -.04em; }
.when span { color: var(--muted); font-weight: 700; }
.meta { color: var(--muted); font-size: .95rem; font-weight: 600; }
h3 { font-size: clamp(1.4rem, 2.6vw, 1.9rem); font-weight: 750; margin-block: .35rem .5rem; }
.body > p:nth-of-type(2) { max-width: 44rem; margin-bottom: .4rem; }
.tags { list-style: none; display: flex; flex-wrap: wrap; gap: .35rem; margin: .75rem 0 0; padding: 0; }
.tags li { font-size: .875rem; font-weight: 600; padding: .1rem .6rem; background: var(--surface-2); border-radius: 6px; }
:root[data-contrast='high'] .tags li { border: 1px solid #fff; }
.act { display: grid; gap: .4rem; align-content: start; justify-items: start; }
.act .btn { width: 100%; }
.empty { padding: 2rem; border: 2px dashed var(--muted); border-radius: var(--r); margin-top: 1rem; }
@media (max-width: 48rem) {
  .event { grid-template-columns: minmax(0, 1fr); gap: .75rem; }
  .when { display: flex; align-items: baseline; gap: .5rem; }
  .when strong { font-size: 3rem; }
}
</style>
