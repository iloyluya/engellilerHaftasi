<script setup lang="ts">
defineProps<{ title: string; hint?: string }>()
</script>

<template>
  <header class="head">
    <div>
      <h1>{{ title }}</h1>
      <p v-if="hint" class="hint">{{ hint }}</p>
    </div>
    <div class="acts"><slot /></div>
  </header>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.75rem; }
h1 { font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 800; }
.hint { margin-top: .4rem; }
.acts { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
</style>
