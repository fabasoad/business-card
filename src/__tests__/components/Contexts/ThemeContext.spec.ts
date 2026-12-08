import {
  initTheme,
  updateThemeInHtml,
  updateThemeInLocalStorage
} from '../../../components/Contexts/ThemeContext'

describe('ThemeContext', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  afterEach(() => {
    vi.restoreAllMocks()
    Reflect.deleteProperty(window, 'matchMedia')
  })

  const stubMatchMedia = (matches: boolean) => {
    window.matchMedia = (query: string): MediaQueryList =>
      ({ matches, media: query }) as MediaQueryList
  }

  test('updateThemeInHtml should set the data-theme attribute', () => {
    updateThemeInHtml('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  test('updateThemeInLocalStorage should store the theme', () => {
    updateThemeInLocalStorage('light')
    expect(window.localStorage.getItem('theme')).toBe('light')
  })

  test('initTheme should return the theme stored in localStorage', () => {
    window.localStorage.setItem('theme', 'dark')
    expect(initTheme()).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  test('initTheme should return the contrast theme stored in localStorage', () => {
    window.localStorage.setItem('theme', 'contrast')
    expect(initTheme()).toBe('contrast')
  })

  test('initTheme should unquote the theme stored in localStorage', () => {
    window.localStorage.setItem('theme', '"light"')
    expect(initTheme()).toBe('light')
  })

  test('initTheme should fall back to the html data-theme attribute', () => {
    window.localStorage.setItem('theme', 'unsupported')
    document.documentElement.setAttribute('data-theme', 'dark')
    expect(initTheme()).toBe('dark')
    expect(window.localStorage.getItem('theme')).toBe('dark')
  })

  test('initTheme should fall back to the dark system preference', () => {
    stubMatchMedia(true)
    expect(initTheme()).toBe('dark')
    expect(window.localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  test('initTheme should fall back to the light system preference', () => {
    stubMatchMedia(false)
    expect(initTheme()).toBe('light')
    expect(window.localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })
})
