<script setup lang="ts">
const { data } = await useFetch('/api/pledges', { default: () => ({ total: 0, items: [] as { id: string; name: string; text: string }[] }) })

const form = reactive({ name: '', text: '' })
const error = ref('')
const success = ref('')
const busy = ref(false)

async function submit() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  success.value = ''
  try {
    await $fetch('/api/pledges', { method: 'POST', body: form })
    success.value = 'Sözünüz alındı. Editör onayından sonra duvarda yer alacak.'
    form.name = ''
    form.text = ''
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
  <section id="duvar" class="section band" aria-labelledby="duvar-title">
    <div class="wrap">
      <div class="head">
        <div>
          <p class="eyebrow">Dayanışma duvarı</p>
          <h2 id="duvar-title" class="title">Bir söz ver, bir engel kaldır.</h2>
        </div>
        <p class="total"><strong>{{ data.total }}</strong> söz verildi</p>
      </div>

      <form class="pledge" @submit.prevent="submit">
        <div class="field grow">
          <label for="p-text">Bu hafta neyi değiştireceksiniz?</label>
          <input id="p-text" v-model="form.text" class="input" required minlength="10" maxlength="160" placeholder="Sunumlarıma altyazı ekleyeceğim.">
        </div>
        <div class="field">
          <label for="p-name">Adınız</label>
          <input id="p-name" v-model="form.name" class="input" required minlength="2" maxlength="40" autocomplete="given-name">
        </div>
        <button class="btn" type="submit" :disabled="busy">Söz ver</button>
      </form>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <p class="ok" role="status">{{ success }}</p>

      <ul class="wall">
        <li v-for="p in data.items" :key="p.id">
          <p class="quote">{{ p.text }}</p>
          <p class="who">{{ p.name }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.band { background: var(--surface); border-top: 1px solid var(--line); }
.head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1.5rem; }
.total { color: var(--muted); font-weight: 600; }
.total strong { display: block; font-family: var(--display); font-size: 3.5rem; line-height: 1; color: var(--ink); }
.pledge { display: flex; flex-wrap: wrap; gap: .75rem; align-items: flex-end; margin-block: 2.25rem .5rem; }
.grow { flex: 1 1 22rem; }
.pledge .field:not(.grow) { flex: 0 1 14rem; }
.wall { list-style: none; margin: 1.5rem 0 0; padding: 0; columns: 3 17rem; column-gap: 1rem; }
.wall li { break-inside: avoid; margin-bottom: 1rem; padding: 1.25rem; background: var(--bg); border-radius: var(--r); border-left: 6px solid var(--flag-blue); }
.wall li:nth-child(5n + 1) { border-left-color: var(--flag-red); }
.wall li:nth-child(5n + 2) { border-left-color: var(--flag-gold); }
.wall li:nth-child(5n + 3) { border-left-color: var(--flag-green); }
.wall li:nth-child(5n + 4) { border-left-color: var(--muted); }
.quote { font-family: var(--display); font-size: 1.3rem; font-weight: 600; line-height: 1.25; }
.who { margin-top: .6rem; color: var(--muted); font-size: .95rem; font-weight: 600; }
</style>
