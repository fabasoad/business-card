import {
  initFontSize,
  updateFontSizeInHtml,
  updateFontSizeInLocalStorage
} from '../../../components/Contexts/FontSizeContext'

describe('FontSizeContext', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-font-size')
  })

  test('updateFontSizeInHtml should set the data-font-size attribute', () => {
    updateFontSizeInHtml('large')
    expect(document.documentElement.getAttribute('data-font-size')).toBe('large')
  })

  test('updateFontSizeInLocalStorage should store the font size', () => {
    updateFontSizeInLocalStorage('x-large')
    expect(window.localStorage.getItem('font-size')).toBe('x-large')
  })

  test.each(['normal', 'large', 'x-large'])(
    'initFontSize should return the stored %s font size', (fontSize: string) => {
      window.localStorage.setItem('font-size', fontSize)
      expect(initFontSize()).toBe(fontSize)
      expect(document.documentElement.getAttribute('data-font-size')).toBe(fontSize)
    }
  )

  test('initFontSize should default to normal and persist it', () => {
    expect(initFontSize()).toBe('normal')
    expect(window.localStorage.getItem('font-size')).toBe('normal')
    expect(document.documentElement.getAttribute('data-font-size')).toBe('normal')
  })

  test('initFontSize should replace an unsupported stored value with normal', () => {
    window.localStorage.setItem('font-size', 'huge')
    expect(initFontSize()).toBe('normal')
    expect(window.localStorage.getItem('font-size')).toBe('normal')
  })
})
