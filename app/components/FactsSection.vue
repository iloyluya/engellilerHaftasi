<template>
  <section class="facts night" aria-labelledby="facts-title">
    <div class="wrap">
      <h2 id="facts-title" class="sr">Rakamlarla ve haklarla</h2>
      <ul class="grid">
        <li>
          <strong>6 kişiden 1</strong>
          <p>Dünyada yaklaşık 1,3 milyar kişi önemli düzeyde engellilik deneyimliyor.</p>
          <a href="https://www.who.int/news-room/fact-sheets/detail/disability-and-health" rel="noopener noreferrer">Kaynak: Dünya Sağlık Örgütü</a>
        </li>
        <li>
          <strong>2006</strong>
          <p>BM Engelli Hakları Sözleşmesi kabul edildi; Türkiye 2009'da taraf oldu.</p>
          <a href="https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-persons-disabilities" rel="noopener noreferrer">Kaynak: BM İnsan Hakları Ofisi</a>
        </li>
        <li>
          <strong>Her gün</strong>
          <p>Erişilebilirlik bir haftalık etkinlik değil, her kararda sorulacak bir sorudur.</p>
          <a href="https://www.w3.org/TR/WCAG22/" rel="noopener noreferrer">Web için rehber: WCAG 2.2</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.facts { background: var(--night); color: var(--on-night); padding-block: clamp(3rem, 7vw, 5rem); }
.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 2.5rem; }
strong { display: block; font-family: var(--display); font-size: clamp(2.5rem, 5.5vw, 4rem); font-weight: 800; line-height: 1; letter-spacing: -.03em; }
li:nth-child(1) strong { color: var(--flag-gold); }
li:nth-child(2) strong { color: var(--flag-blue); }
li:nth-child(3) strong { color: var(--flag-green); }
p { margin-block: .9rem .5rem; }
a { color: var(--on-night); font-size: .95rem; }
:root[data-contrast='high'] li strong { color: #fff; }
</style>
