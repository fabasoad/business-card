import type { MockInstance } from 'vitest'
import '@testing-library/jest-dom'
import * as React from 'react'
import { render } from '@testing-library/react'
import * as StatsHooks from '../../../components/Stats/hooks'

import StatsStackExchange from '../../../components/Stats/StatsStackExchange'
import { StackOverflowService } from '../../../scripts/services/StackOverflowService'
import { randomNumber } from '../../TestUtils'

vi.mock('../../../components/LoadingSpinner')
vi.mock('../../../components/Stats/StatsCommon')

describe('StatsStackExchange', () => {
  let useFetchStatsSpy: MockInstance

  const renderComponent = () => render(
    <StatsStackExchange
      factory={() => new StackOverflowService({ reputation: 0, answerCount: 0 })}
      techName="stackoverflow"
      url="https://stackoverflow.com/users/470214/fabasoad"
      icon="🏆"
    />
  )

  beforeEach(() => {
    useFetchStatsSpy = vi.spyOn(StatsHooks, 'useFetchStats')
  })

  afterEach(() => {
    useFetchStatsSpy.mockRestore()
  })

  test('should render StatsStackExchange correctly while loading', () => {
    useFetchStatsSpy.mockImplementation(() => ({ data: undefined, isLoading: true }))
    const { container } = renderComponent()
    expect(
      container.querySelector('div[data-testid="LoadingSpinner-undefined-undefined"]')
    ).toBeInTheDocument()
  })

  test('should render StatsStackExchange correctly when data is not loaded yet', () => {
    useFetchStatsSpy.mockImplementation(() => ({ data: undefined, isLoading: false }))
    const { container } = renderComponent()
    expect(
      container.querySelector('div[data-testid="LoadingSpinner-undefined-undefined"]')
    ).toBeInTheDocument()
  })

  test('should render StatsStackExchange correctly when loaded', () => {
    const expectedReputation: number = randomNumber(1, 10000)
    useFetchStatsSpy.mockImplementation(() => (
      { data: { reputation: expectedReputation }, isLoading: false }
    ))
    const { container } = renderComponent()
    expect(
      container.querySelector(
        'div[data-testid="StatsCommon-stackoverflow-https://stackoverflow.com/users/470214/fabasoad"]'
      )
    ).toHaveTextContent(`🏆 ${expectedReputation}`)
  })
})
