import i18nLanguageCodeTranslator, {
  I18nLanguageCodeFormat,
  type I18nLanguageCodeTranslatorFunc
} from '../../../scripts/i18n/I18nLanguageCodeTranslator'

describe('I18nLanguageCodeTranslator', () => {
  test('should translate ISO 3166-1 alpha-2 codes to ISO 639-1 codes', () => {
    const translate: I18nLanguageCodeTranslatorFunc =
      i18nLanguageCodeTranslator.getTranslateFunc(
        I18nLanguageCodeFormat.ISO_3166_1_alpha_2,
        I18nLanguageCodeFormat.ISO_639_1
      )
    expect(translate('gb')).toBe('en')
    expect(translate('jp')).toBe('ja')
    expect(translate('ua')).toBe('uk')
  })

  test('should translate ISO 639-1 codes to ISO 3166-1 alpha-2 codes', () => {
    const translate: I18nLanguageCodeTranslatorFunc =
      i18nLanguageCodeTranslator.getTranslateFunc(
        I18nLanguageCodeFormat.ISO_639_1,
        I18nLanguageCodeFormat.ISO_3166_1_alpha_2
      )
    expect(translate('en')).toBe('gb')
    expect(translate('ja')).toBe('jp')
    expect(translate('uk')).toBe('ua')
  })

  test('should keep codes unchanged when both formats are the same', () => {
    const translate: I18nLanguageCodeTranslatorFunc =
      i18nLanguageCodeTranslator.getTranslateFunc(
        I18nLanguageCodeFormat.ISO_639_1,
        I18nLanguageCodeFormat.ISO_639_1
      )
    expect(translate('en')).toBe('en')
    expect(translate('ja')).toBe('ja')
  })

  test('should return unknown codes as is', () => {
    const translate: I18nLanguageCodeTranslatorFunc =
      i18nLanguageCodeTranslator.getTranslateFunc(
        I18nLanguageCodeFormat.ISO_3166_1_alpha_2,
        I18nLanguageCodeFormat.ISO_639_1
      )
    expect(translate('xx')).toBe('xx')
  })
})
