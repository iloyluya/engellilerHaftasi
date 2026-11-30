<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Yönetim girişi' })

const password = ref('')
const error = ref('')
const busy = ref(false)

async function submit() {
  busy.value = true
  error.value = ''
  try {
    await $fetch('/api/admin/login', { method: 'POST', body: { password: password.value } })
    await navigateTo('/yonetim')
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
  <main class="page">
    <form class="card stack" @submit.prevent="submit">
      <BrandMark />
      <h1>Yönetim paneli</h1>
      <div class="field">
        <label for="password">Parola</label>
        <input id="password" v-model="password" class="input" type="password" required autocomplete="current-password">
      </div>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <button class="btn" type="submit" :disabled="busy">{{ busy ? 'Giriş yapılıyor…' : 'Giriş yap' }}</button>
      <NuxtLink to="/">Siteye dön</NuxtLink>
    </form>
  </main>
</template>

<style scoped>
.page { min-height: 100dvh; display: grid; place-items: center; padding: 1rem; }
.card { width: min(100%, 25rem); padding: 2rem; background: var(--surface); border: 2px solid var(--ink); border-radius: var(--r); }
h1 { font-size: 2.25rem; font-weight: 800; }
</style>
