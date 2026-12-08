import { type Context, createContext, useContext } from 'react'

type FontSizeContextType = {
  fontSize: string,
  setFontSize: (fontSize: string) => void
}

export const SUPPORTED_FONT_SIZES = ['normal', 'large', 'x-large']

function isSupportedFontSize(fontSize: string | null): fontSize is string {
  return fontSize != null && SUPPORTED_FONT_SIZES.includes(fontSize)
}

export function updateFontSizeInHtml(v: string) {
  document.documentElement.setAttribute('data-font-size', v)
}

export function updateFontSizeInLocalStorage(v: string) {
  window.localStorage.setItem('font-size', v)
}

export function initFontSize(): string {
  const stored: string | null = window.localStorage.getItem('font-size')
  const fontSize: string = isSupportedFontSize(stored)
    ? stored : SUPPORTED_FONT_SIZES[0]
  if (!isSupportedFontSize(stored)) {
    updateFontSizeInLocalStorage(fontSize)
  }
  if (document.documentElement.getAttribute('data-font-size') !== fontSize) {
    updateFontSizeInHtml(fontSize)
  }
  return fontSize
}

const FontSizeContext: Context<FontSizeContextType> =
  createContext<FontSizeContextType>({
    fontSize: SUPPORTED_FONT_SIZES[0],
    // biome-ignore lint/suspicious/noEmptyBlockStatements: Default value
    setFontSize: () => {}
  })
export default FontSizeContext

export const useFontSizeContext = () => useContext(FontSizeContext)
