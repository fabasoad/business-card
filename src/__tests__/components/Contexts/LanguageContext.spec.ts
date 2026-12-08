import type { MockInstance } from 'vitest'
import { initLanguage } from '../../../components/Contexts/LanguageContext'

vi.mock('react-i18next', () => ({
  initReactI18next: { type: '3rdParty', init: () => undefined }
}))

describe('LanguageContext', () => {
  let getItemSpy: MockInstance

  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    getItemSpy?.mockRestore()
  })

  test('initLanguage should return the language stored by i18next', async () => {
    const language: string = await initLanguage()
    expect(language).toBe(window.localStorage.getItem('i18nextLng'))
    expect(document.documentElement.getAttribute('lang')).toBe('en')
  })

  test('initLanguage should fall back to the default locale when nothing is stored', async () => {
    getItemSpy = vi.spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => null)
    const language: string = await initLanguage()
    expect(language).toBe('gb')
    expect(document.documentElement.getAttribute('lang')).toBe('en')
  })
})
