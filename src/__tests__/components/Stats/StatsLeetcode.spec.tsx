import type { MockInstance } from 'vitest'
import '@testing-library/jest-dom'
import * as React from 'react'
import { render } from '@testing-library/react'
import type { ServiceFactory } from '../../../components/Stats/hooks'
import * as StatsHooks from '../../../components/Stats/hooks'

import StatsLeetcode from '../../../components/Stats/StatsLeetcode'
import type {
  LeetcodeService,
  LeetcodeStats
} from '../../../scripts/services/LeetcodeService'
import { randomNumber } from '../../TestUtils'

vi.mock('../../../components/LoadingSpinner')
vi.mock('../../../components/Stats/StatsCommon')
vi.mock('../../../scripts/services/LeetcodeService')

describe('StatsLeetcode', () => {
  let useFetchStatsSpy: MockInstance

  beforeEach(() => {
    useFetchStatsSpy = vi.spyOn(StatsHooks, 'useFetchStats')
  })

  afterEach(() => {
    useFetchStatsSpy.mockRestore()
  })

  test('should render StatsLeetcode correctly while loading', () => {
    useFetchStatsSpy.mockImplementation(() => ({ data: null, isLoading: true }))
    const { container } = render(
      <StatsLeetcode
        totalSolved={randomNumber(1, 100)}
        totalEasy={randomNumber(1, 100)}
        totalMedium={randomNumber(1, 100)}
        totalHard={randomNumber(1, 100)}
      />
    )
    expect(
      container.querySelector('div[data-testid="LoadingSpinner-undefined-undefined"]')
    ).toBeInTheDocument()
  })

  test('should render StatsLeetcode correctly when data is not loaded yet', () => {
    useFetchStatsSpy.mockImplementation(() => ({ data: undefined, isLoading: false }))
    const { container } = render(<StatsLeetcode />)
    expect(
      container.querySelector('div[data-testid="LoadingSpinner-undefined-undefined"]')
    ).toBeInTheDocument()
  })

  test('should render StatsLeetcode correctly when loaded', () => {
    const expectedTotalSolved: number = randomNumber(1, 100)
    useFetchStatsSpy.mockImplementation(
      (factory: ServiceFactory<LeetcodeService, LeetcodeStats>) => (
        { data: (factory() as any)['stats'], isLoading: false }
      )
    )
    const { container } = render(
      <StatsLeetcode
        totalSolved={expectedTotalSolved}
        totalEasy={randomNumber(1, 100)}
        totalMedium={randomNumber(1, 100)}
        totalHard={randomNumber(1, 100)}
      />
    )
    expect(
      container.querySelector('div[data-testid="StatsCommon-leetcode-https://leetcode.com/fabasoad"]')
    ).toHaveTextContent(`✔️ ${expectedTotalSolved}`)
  })
})
