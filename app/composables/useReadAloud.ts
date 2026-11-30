// Tarayıcının kendi konuşma motoru kullanılır; metin hiçbir yere gönderilmez.
export function useReadAloud() {
  const speaking = useState('read-aloud', () => false)

  function stop() {
    if (import.meta.client) window.speechSynthesis?.cancel()
    speaking.value = false
  }

  function toggle() {
    if (speaking.value) return stop()
    const blocks = document.querySelectorAll<HTMLElement>('#icerik :is(h1, h2, h3, p, li)')
    const chunks = [...blocks]
      .filter(el => !el.closest('dialog, form, svg, [aria-hidden="true"]') && !el.closest('.sr'))
      .map(el => el.textContent?.trim())
      .filter((text): text is string => !!text)
    if (!chunks.length || !window.speechSynthesis) return

    const voice = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith('tr'))
    speaking.value = true
    chunks.forEach((text, i) => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'tr-TR'
      if (voice) utterance.voice = voice
      if (i === chunks.length - 1) utterance.onend = () => { speaking.value = false }
      speechSynthesis.speak(utterance)
    })
  }

  return { speaking, toggle, stop }
}
