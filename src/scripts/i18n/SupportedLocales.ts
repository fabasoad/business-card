import { Locale } from './types'

const DEFAULT_LOCALE: Locale = new Locale('gb')

export default class SupportedLocales {
  static _items: Locale[] = [
    DEFAULT_LOCALE,
    new Locale('jp'),
    new Locale('ua')
  ]

  static default: Locale = DEFAULT_LOCALE

  static find(code: string): Locale | undefined {
    return SupportedLocales._items.find((l: Locale) => l.code === code)
  }

  static getOrDefault(code: string): Locale {
    return SupportedLocales.find(code) || SupportedLocales.default
  }

  static getExceptOf(code: string): Locale[] {
    return SupportedLocales._items.filter((l: Locale) => l.code !== code)
  }
}
