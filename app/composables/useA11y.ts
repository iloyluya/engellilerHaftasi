export interface A11ySettings {
  scale: number
  theme: 'system' | 'light' | 'dark'
  contrast: boolean
  dyslexia: boolean
  motion: boolean
  underline: boolean
  spacing: boolean
}

export const A11Y_DEFAULTS: A11ySettings = {
  scale: 100, theme: 'system', contrast: false, dyslexia: false, motion: false, underline: false, spacing: false,
}

export const useA11y = () => useState<A11ySettings>('a11y', () => ({ ...A11Y_DEFAULTS }))
export const useA11yPanelOpen = () => useState('a11y-open', () => false)

function setData(key: string, value: string | false) {
  const data = document.documentElement.dataset
  if (value) data[key] = value
  else delete data[key]
}

export function applyA11y(s: A11ySettings) {
  document.documentElement.style.fontSize = s.scale === 100 ? '' : `${s.scale}%`
  setData('theme', s.theme !== 'system' && s.theme)
  setData('contrast', s.contrast && 'high')
  setData('font', s.dyslexia && 'dyslexia')
  setData('motion', s.motion && 'off')
  setData('links', s.underline && 'underline')
  setData('spacing', s.spacing && 'wide')
}
