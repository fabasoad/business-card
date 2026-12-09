import { type Context, createContext, useContext } from 'react'

type ThemeContextType = {
  theme: string,
  setTheme: (language: string) => void
}

export const SUPPORTED_THEMES = ['dark', 'light', 'contrast']

function isSupportedTheme(theme: string | null): theme is string {
  return theme != null && SUPPORTED_THEMES.includes(theme)
}

export function updateThemeInHtml(v: string) {
  document.documentElement.setAttribute('data-theme', v)
}

export function updateThemeInLocalStorage(v: string) {
  window.localStorage.setItem('theme', v)
}

export function initTheme(): string {
  let theme: string | null = window.localStorage.getItem('theme')
  if (theme != null) {
    theme = theme.substring(
      theme.startsWith('"') ? 1 : 0,
      theme.length - (theme.endsWith('"') ? 1 : 0)
    )
  }

  if (!isSupportedTheme(theme)) {
    theme = document.documentElement.getAttribute('data-theme')
  }

  if (!isSupportedTheme(theme)) {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? SUPPORTED_THEMES[0] : SUPPORTED_THEMES[1]
  }

  if (!isSupportedTheme(window.localStorage.getItem('theme'))) {
    updateThemeInLocalStorage(theme)
  }

  if (!isSupportedTheme(document.documentElement.getAttribute('data-theme'))) {
    updateThemeInHtml(theme)
  }
  return theme
}

const ThemeContext: Context<ThemeContextType> = createContext<ThemeContextType>({
  theme: SUPPORTED_THEMES[1],
  // biome-ignore lint/suspicious/noEmptyBlockStatements: Default value
  setTheme: () => {}
})
export default ThemeContext

export const useThemeContext = () => useContext(ThemeContext)
