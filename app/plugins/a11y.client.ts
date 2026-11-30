export default defineNuxtPlugin(() => {
  const settings = useA11y()
  try {
    const saved = JSON.parse(localStorage.getItem('eh-a11y') ?? '{}')
    settings.value = { ...A11Y_DEFAULTS, ...saved }
  }
  catch { /* Depolama kapalıysa varsayılanlarla devam edilir. */ }

  watch(settings, (value) => {
    applyA11y(value)
    try { localStorage.setItem('eh-a11y', JSON.stringify(value)) }
    catch { /* Ayar yalnızca bu oturumda geçerli kalır. */ }
  }, { deep: true, immediate: true })
})
