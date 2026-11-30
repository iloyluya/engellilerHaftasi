<script setup lang="ts">
const settings = useA11y()
const open = useA11yPanelOpen()
const dialog = ref<HTMLDialogElement>()

watch(open, (value) => {
  if (value) dialog.value?.showModal()
  else dialog.value?.close()
})

const scales = [100, 115, 130, 150]
const themes = [
  { value: 'system', label: 'Sistem' },
  { value: 'light', label: 'Açık' },
  { value: 'dark', label: 'Koyu' },
] as const
const toggles = [
  { key: 'contrast', label: 'Yüksek kontrast', hint: 'Siyah zemin, en güçlü metin karşıtlığı' },
  { key: 'dyslexia', label: 'Disleksi dostu yazı tipi', hint: 'OpenDyslexic yazı tipine geçer' },
  { key: 'spacing', label: 'Geniş satır aralığı', hint: 'Satır ve harf aralığını açar' },
  { key: 'underline', label: 'Bağlantıların altını çiz', hint: 'Bağlantıları renkten bağımsız gösterir' },
  { key: 'motion', label: 'Hareketi azalt', hint: 'Canlandırmaları kapatır' },
] as const

function reset() {
  settings.value = { ...A11Y_DEFAULTS }
}
</script>

<template>
  <dialog ref="dialog" aria-labelledby="a11y-title" @close="open = false" @click.self="open = false">
    <div class="dialog-head">
      <h2 id="a11y-title">Sitenizi siz ayarlayın</h2>
      <button class="btn ghost small" type="button" @click="open = false">Kapat</button>
    </div>
    <div class="stack">
      <fieldset>
        <legend>Metin boyutu</legend>
        <div class="seg">
          <label v-for="s in scales" :key="s">
            <input v-model="settings.scale" type="radio" name="scale" :value="s">
            <span>%{{ s }}</span>
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Tema</legend>
        <div class="seg">
          <label v-for="t in themes" :key="t.value">
            <input v-model="settings.theme" type="radio" name="theme" :value="t.value">
            <span>{{ t.label }}</span>
          </label>
        </div>
      </fieldset>
      <div>
        <label v-for="t in toggles" :key="t.key" class="check">
          <input v-model="settings[t.key]" type="checkbox">
          <span><strong>{{ t.label }}</strong><br><span class="hint">{{ t.hint }}</span></span>
        </label>
      </div>
      <p class="hint">Ayarlarınız yalnızca bu tarayıcıda saklanır.</p>
      <button class="btn ghost" type="button" @click="reset">Varsayılana dön</button>
    </div>
  </dialog>
</template>

<style scoped>
.seg { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .5rem; }
.seg label { flex: 1 1 4rem; position: relative; cursor: pointer; }
.seg input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
.seg span {
  display: grid; place-items: center; min-height: 2.75rem; padding-inline: .5rem;
  border: 2px solid var(--muted); border-radius: 10px; font-weight: 700;
}
.seg input:checked + span { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.seg input:focus-visible + span { outline: 3px solid var(--focus); outline-offset: 3px; }
</style>
