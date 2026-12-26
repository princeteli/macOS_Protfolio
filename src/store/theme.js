import { create } from 'zustand'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  try {
    return localStorage.getItem('portfolio_theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

const applyThemeAttr = (theme) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }
}

const initial = getInitialTheme()
applyThemeAttr(initial)

const useThemeStore = create((set) => ({
  theme: initial,
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark'
      applyThemeAttr(next)
      try {
        localStorage.setItem('portfolio_theme', next)
      } catch {
        // ignore storage errors
      }
      return { theme: next }
    }),
  setTheme: (next) =>
    set(() => {
      applyThemeAttr(next)
      try {
        localStorage.setItem('portfolio_theme', next)
      } catch {
        // ignore storage errors
      }
      return { theme: next }
    }),
}))

export default useThemeStore
