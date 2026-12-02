import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { gotoHydrated, measureLayout, PAGES } from './helpers'

test.describe('automated accessibility (axe-core)', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'axe runs once, in Chromium')

  for (const width of [390, 1440]) {
    for (const { name, path } of PAGES) {
      test(`${name} @ ${width}px has no WCAG 2.2 A/AA violations`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(path)
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze()
        expect(results.violations.map(v => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([])
      })
    }
  }

  test('mobile menu open has no violations', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await gotoHydrated(page, '/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
    expect(results.violations.map(v => v.id)).toEqual([])
  })
})

test.describe('structure', () => {
  for (const { name, path } of PAGES) {
    test(`${name}: one h1, main landmark, no skipped heading levels`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('main#main')).toHaveCount(1)
      const levels = await page.locator('h1, h2, h3, h4').evaluateAll(els => els.map(e => Number(e.tagName[1])))
      for (let i = 1; i < levels.length; i++) expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1)
    })
  }
})

test.describe('text enlargement and reflow', () => {
  for (const { name, path } of PAGES) {
    test(`${name} @ 320px with 200% text has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 })
      await page.goto(path)
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
      const layout = await measureLayout(page)
      expect(layout.overflowX).toBeLessThanOrEqual(0)
      expect(layout.outside).toEqual([])
    })
  }
})

test('reduced motion disables transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const duration = await page.getByRole('link', { name: /More About Me/ }).evaluate(el => getComputedStyle(el).transitionDuration)
  expect(Number.parseFloat(duration)).toBeLessThan(0.01)
})
