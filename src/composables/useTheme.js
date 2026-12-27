import { ref } from 'vue'

const STORAGE_KEY = 'viewmark-theme'

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialTheme() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return getSystemTheme()
}

// Module-level singleton so every component shares the same state.
const theme = ref(getInitialTheme())

function applyTheme(value) {
  document.documentElement.setAttribute('data-bs-theme', value)
  document.documentElement.style.colorScheme = value

  // Keep the PWA's browser chrome in sync with the current mode.
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', value === 'dark' ? '#1a1d21' : '#0d6efd')
}

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  localStorage.setItem(STORAGE_KEY, theme.value)
  applyTheme(theme.value)
}

// Apply immediately (belt and suspenders with the inline script in index.html).
applyTheme(theme.value)

export function useTheme() {
  return { theme, toggleTheme }
}
