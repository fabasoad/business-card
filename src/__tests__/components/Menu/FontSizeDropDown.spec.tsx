import type { MockInstance } from 'vitest'
import '@testing-library/jest-dom'
import * as React from 'react'
import FontSizeDropDown from '../../../components/Menu/FontSizeDropDown'
import { render } from '@testing-library/react'
import * as FontSizeContext from '../../../components/Contexts/FontSizeContext'

describe('FontSizeDropDown', () => {
  let useFontSizeContextSpy: MockInstance

  beforeEach(() => {
    useFontSizeContextSpy = vi.spyOn(FontSizeContext, 'useFontSizeContext')
  })

  afterEach(() => {
    useFontSizeContextSpy.mockRestore()
  })

  test.each(
    ['normal', 'large', 'x-large']
  )('should render FontSizeDropDown correctly when font size is %s', (fontSize: string) => {
    useFontSizeContextSpy.mockImplementation(() => ({ fontSize }))
    const { container } = render(<FontSizeDropDown />)
    const div = container.querySelector('div.dropdown')!
    const toggle = div.querySelector('button.btn.nav-link.dropdown-toggle')!
    expect(toggle).toHaveTextContent(`font-sizes.${fontSize}`)
    expect(
      toggle.querySelector('i.fa.fa-solid.fa-text-height')
    ).toBeInTheDocument()
  })
})
