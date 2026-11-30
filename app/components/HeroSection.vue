<script setup lang="ts">
const WEEK_START = Date.parse('2027-05-10T00:00:00+03:00')
const days = useState('days-left', () => Math.max(0, Math.ceil((WEEK_START - Date.now()) / 86_400_000)))
const bands = ['red', 'gold', 'white', 'blue', 'green']
</script>

<template>
  <section class="hero night" aria-labelledby="hero-title">
    <div class="bands" aria-hidden="true">
      <i v-for="(b, i) in bands" :key="b" :style="{ '--c': `var(--flag-${b})`, '--i': i }" />
    </div>
    <div class="wrap inner">
      <p class="date">Engelliler Haftası · 10–16 Mayıs 2027</p>
      <h1 id="hero-title">
        Engel insanda değil,
        <mark>tasarımda.</mark>
      </h1>
      <p class="sub">
        Merdiven de bir tasarım kararı, rampa da. Bu hafta kararları birlikte değiştiriyoruz.
      </p>
      <div class="cta">
        <a class="btn light" href="#sokak">Sokağı dönüştür</a>
        <a class="btn outline" href="#program">Programı gör</a>
      </div>
      <p class="count"><strong>{{ days }}</strong> gün kaldı</p>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; background: var(--night); color: var(--on-night); }
.inner { position: relative; padding-block: clamp(4rem, 11vw, 8.5rem) clamp(3rem, 7vw, 5rem); }
.date { font-weight: 700; color: var(--on-night-muted); }
h1 { font-size: clamp(3rem, 10.5vw, 8.25rem); font-weight: 800; line-height: .98; letter-spacing: -.035em; margin-top: 1rem; max-width: 11em; }
mark { display: inline-block; background: var(--flag-gold); color: #14161a; padding: 0 .14em .04em; border-radius: .12em; transform: rotate(-1.5deg); }
.sub { font-size: clamp(1.15rem, 2.2vw, 1.45rem); max-width: 34rem; margin-top: 1.75rem; color: var(--on-night); }
.cta { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; }
.btn.light { background: var(--on-night); color: #14161a; border-color: var(--on-night); }
.btn.outline { background: transparent; color: var(--on-night); border-color: var(--on-night); }
.count { margin-top: 2.5rem; color: var(--on-night-muted); }
.count strong { font-family: var(--display); font-size: 2.25rem; color: var(--on-night); margin-right: .2rem; font-variant-numeric: tabular-nums; }

/* Engelli Onur Bayrağı'nın beş rengi: köşeden geçen şerit */
.bands { position: absolute; right: -14rem; top: -8rem; bottom: -8rem; width: 34rem; display: flex; transform: rotate(32deg); transform-origin: center; opacity: .95; }
.bands i { flex: 1; background: var(--c); animation: rise .9s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i) * 70ms); }
@keyframes rise { from { transform: translateY(100%); } to { transform: none; } }
:root[data-contrast='high'] .bands { opacity: .35; }
/* Dar ekranda şerit metne binmesin: alta düz bir bant olarak iner. */
@media (max-width: 70rem) {
  .bands { inset: auto 0 0; width: 100%; height: 1rem; transform: none; opacity: 1; }
}
</style>
