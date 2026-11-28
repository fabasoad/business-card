export enum I18nLanguageCodeFormat {
  ISO_639_1,
  ISO_3166_1_alpha_2
}

export type I18nLanguageCodeTranslatorFunc = (code: string) => string

class I18nLanguageCodeTranslator {
  // [ISO 639-1, ISO 3166-1 alpha-2] pairs for every supported language.
  private readonly codePairs: ReadonlyArray<readonly [string, string]> = [
    ['en', 'gb'],
    ['ja', 'jp'],
    ['uk', 'ua']
  ]

  public getTranslateFunc(from: I18nLanguageCodeFormat, to: I18nLanguageCodeFormat):
    I18nLanguageCodeTranslatorFunc {
    const translationMap = new Map<string, string>()
    for (const [iso6391, iso31661Alpha2] of this.codePairs) {
      const fromCode: string =
        from === I18nLanguageCodeFormat.ISO_639_1 ? iso6391 : iso31661Alpha2
      const toCode: string =
        to === I18nLanguageCodeFormat.ISO_639_1 ? iso6391 : iso31661Alpha2
      translationMap.set(fromCode, toCode)
    }
    return (code: string): string => {
      return translationMap.get(code) ?? code
    }
  }
}

const i18nLanguageCodeTranslator = new I18nLanguageCodeTranslator();
export default i18nLanguageCodeTranslator
