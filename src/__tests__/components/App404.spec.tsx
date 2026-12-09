import '@testing-library/jest-dom'
import * as React from 'react'
import { useTranslation } from 'react-i18next'
import App404 from '../../components/App404'
import BaseConstants from '../../scripts/BaseConstants'
import SupportedLocales from '../../scripts/i18n/SupportedLocales'
import type { Locale } from '../../scripts/i18n/types'
import { render } from '@testing-library/react'

describe('App404', () => {
  test.each(
    SupportedLocales._items
  )('[$code] should render App404 correctly', ({ code }: Locale) => {
    const { i18n } = useTranslation()
    i18n.language = code

    const { container } = render(<App404 />)
    const cols = container.querySelectorAll(
      `main.container.d-flex.font-regular.font-${code === 'jp' ? '' : 'non-'}jp > div.row > div.col`
    )
    expect(cols).toHaveLength(2)
    expect(cols.item(0).querySelector('h1')).toHaveTextContent('404.text.1')
    const link = cols.item(1).querySelector('a')!
    expect(link).toHaveAttribute('href', BaseConstants.BASE_URL)
    expect(link).toHaveTextContent('404.text.2')
    expect(cols.item(1).querySelector('span.blinker')).toHaveTextContent('_')
  })
})
