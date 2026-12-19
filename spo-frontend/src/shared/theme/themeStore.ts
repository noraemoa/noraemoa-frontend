// 화면 테마. 첫 화면이 깜빡이지 않도록 index.html 이 저장된 값을 <html> 에 먼저 넣어둔다.
import { create } from 'zustand'

export type Theme = 'lemon' | 'christmas'

const STORAGE_KEY = 'noraemoa-theme'
const BAR_COLOR: Record<Theme, string> = {
  lemon: '#ffffff',
  christmas: '#0d1626',
}

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', BAR_COLOR[theme])
}

interface ThemeState {
  theme: Theme
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>((set, get) => {
  const initial: Theme =
    document.documentElement.dataset.theme === 'christmas'
      ? 'christmas'
      : 'lemon'
  applyTheme(initial)

  return {
    theme: initial,
    toggleTheme: () => {
      const theme = get().theme === 'lemon' ? 'christmas' : 'lemon'
      applyTheme(theme)
      try {
        localStorage.setItem(STORAGE_KEY, theme)
      } catch {
        // 저장소를 못 쓰는 환경에서는 이번 방문에만 적용한다.
      }
      set({ theme })
    },
  }
})
