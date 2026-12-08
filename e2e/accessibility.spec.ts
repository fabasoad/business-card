import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import type { Result } from 'axe-core'

// Accessibility regression gate for the built site (see #418, #46).
//
// The check fails on ANY axe violation in the site's own markup. The
// gate originally failed only on `critical`/`serious` violations while
// pre-existing structural debt (heading order, missing landmarks) was
// only reported; that debt was fixed under #46, so nothing is tolerated
// any more: any new violation, at any impact level, fails this test.
const THIRD_PARTY_EXCLUDES: string[] = [
  '[id^="kofi-widget-overlay"]',
  '[id^="kofi-wo-container"]'
]

function formatViolations(violations: Result[]): string {
  return violations
    .map((v) => `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} node(s))`)
    .join('\n')
}

async function analyze(page: import('@playwright/test').Page) {
  let axeBuilder = new AxeBuilder({ page })
  for (const selector of THIRD_PARTY_EXCLUDES) {
    axeBuilder = axeBuilder.exclude(selector)
  }
  const { violations } = await axeBuilder.analyze()
  return violations
}

for (const path of ['/', '/404.html']) {
  test(`built site ${path} has no axe violations`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    // Let the React app render and settle before scanning.
    await page.waitForSelector('#app > *')
    await page.waitForTimeout(2000)

    const violations = await analyze(page)
    expect(
      violations,
      `Axe violations on ${path}:\n${formatViolations(violations)}`
    ).toEqual([])
  })
}

test('built site / in the high-contrast theme has no axe violations', async ({
  page
}) => {
  // Preselect the contrast theme added under #46 before the app boots.
  await page.addInitScript(() => {
    window.localStorage.setItem('theme', 'contrast')
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#app > *')
  await page.waitForTimeout(2000)
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'contrast')

  const violations = await analyze(page)
  expect(
    violations,
    `Axe violations on / (contrast theme):\n${formatViolations(violations)}`
  ).toEqual([])
})
