<script setup lang="ts">
const rules = [
  { find: ['özürlü'], use: 'engelli', why: '“Özür” kusur çağrıştırır. Türkiye mevzuatında da 2013’ten bu yana “engelli” kullanılıyor.' },
  { find: ['sakat'], use: 'engelli birey', why: 'Kişiyi eksiklik üzerinden tanımlayan, damgalayıcı bir sözcüktür.' },
  { find: ['normal insan', 'normal kişi', 'normal çocuk'], use: 'engeli olmayan kişi', why: 'Engelli bireyleri “normal dışı” konumuna iter.' },
  { find: ['mahkûm', 'mahkum'], use: 'tekerlekli sandalye kullanan', why: 'Tekerlekli sandalye bir ceza değil, özgürlük sağlayan bir araçtır.' },
  { find: ['rağmen'], use: 'bu ifadeyi çıkarın', why: '“Engeline rağmen başardı” kalıbı, başarıyı şaşırtıcı bir istisna gibi sunar.' },
  { find: ['dilsiz'], use: 'işaret dili kullanan kişi', why: 'İşaret dilleri tam ve gerçek dillerdir; kimse “dilsiz” değildir.' },
  { find: ['zavallı', 'muhtaç', 'kader kurbanı'], use: 'bu ifadeyi çıkarın', why: 'Acıma dili, hak sahipliğini görünmez kılar.' },
] as const

const examples = [
  'Özürlü çocuklar engeline rağmen başardı.',
  'Tekerlekli sandalyeye mahkûm genç, normal insanlarla yarıştı.',
  'Dilsiz komşum çok zavallı biri değil.',
  'Engelli bireylerle birlikte kampüsün erişimini denetledik.',
]

const text = ref(examples[0]!)
const hits = computed(() => {
  const lower = text.value.toLocaleLowerCase('tr')
  return rules.flatMap((rule) => {
    const term = rule.find.find(f => lower.includes(f))
    return term ? [{ term, use: rule.use, why: rule.why }] : []
  })
})
</script>

<template>
  <section id="dil" class="section" aria-labelledby="dil-title">
    <div class="wrap grid">
      <div>
        <p class="eyebrow">Dil düzelticisi</p>
        <h2 id="dil-title" class="title">Söz de bir rampadır.</h2>
        <p class="lead">Bir cümle yazın, kapı kapatan kalıpları hemen görün. Emin değilseniz en doğrusu kişiye nasıl anılmak istediğini sormaktır.</p>
        <div class="field box">
          <label for="dil-input">Cümleniz</label>
          <textarea id="dil-input" v-model="text" class="input" rows="3" maxlength="400" />
        </div>
        <p class="hint try">Deneyin:</p>
        <div class="chips">
          <button v-for="(e, i) in examples" :key="e" class="chip" type="button" @click="text = e">Örnek {{ i + 1 }}</button>
        </div>
      </div>
      <div class="results">
        <p role="status" class="sum">
          <template v-if="!text.trim()">Düzeltme için bir cümle yazın.</template>
          <template v-else-if="hits.length">{{ hits.length }} öneri var</template>
          <template v-else>Bu cümlede tanıdığımız bir kalıp yok. Güzel!</template>
        </p>
        <ul>
          <li v-for="h in hits" :key="h.term">
            <p class="swap"><s>{{ h.term }}</s> <span aria-hidden="true">→</span> <span class="sr">yerine</span> <strong>{{ h.use }}</strong></p>
            <p class="hint">{{ h.why }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: clamp(2rem, 5vw, 4rem); align-items: start; }
.box { margin-top: 1.75rem; }
.try { margin-block: .75rem .35rem; }
.results { background: var(--surface); border: 2px solid var(--ink); border-radius: var(--r); padding: 1.5rem; min-height: 16rem; }
.sum { font-family: var(--display); font-size: 1.5rem; font-weight: 750; }
ul { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: 1rem; }
li { padding-top: 1rem; border-top: 1px solid var(--line); }
.swap { font-size: 1.15rem; }
s { color: var(--danger); text-decoration-thickness: 2px; }
</style>
