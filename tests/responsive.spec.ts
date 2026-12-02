import { expect, test } from '@playwright/test'
import { gotoHydrated, measureLayout, PAGES, VIEWPORTS } from './helpers'

for (const viewport of VIEWPORTS) {
  for (const { name, path } of PAGES) {
    test(`${name} @ ${viewport.width}x${viewport.height}: no overflow, clipping or small targets`, async ({ page }) => {
      await page.setViewportSize(viewport)
      await page.goto(path)
      const layout = await measureLayout(page)

      expect(layout.overflowX, 'horizontal overflow (px)').toBeLessThanOrEqual(0)
      expect(layout.outside, 'elements past the right edge').toEqual([])
      expect(layout.clipped, 'clipped text').toEqual([])
      expect(layout.smallTargets, 'touch targets under 44px').toEqual([])
      expect(layout.smallText, 'text under 14px').toEqual([])
    })
  }
}

test.describe('screenshots', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Screenshots are captured once, in Chromium')

  const shots = [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]

  for (const viewport of shots) {
    for (const { name, path } of PAGES) {
      test(`${name} full page @ ${viewport.width}`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto(path, { waitUntil: 'networkidle' })
        // Playwright's fullPage capture can re-select srcset images mid-capture and paint them blank,
        // so grow the viewport to the page height and wait for images to decode instead.
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        await page.setViewportSize({ width: viewport.width, height })
        await page.waitForLoadState('networkidle')
        await page.evaluate(() => Promise.all([...document.images].map(img => img.decode().catch(() => {}))))
        await page.screenshot({ path: `test-results/screenshots/${name}-${viewport.width}.png` })
      })
    }
  }

  test('home first mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.screenshot({ path: 'test-results/screenshots/home-390-first-viewport.png' })
    // Name, title and the Resume button fit in the first screen
    for (const locator of [page.getByRole('heading', { level: 1 }), page.getByRole('link', { name: /View Resume/ })]) {
      const box = await locator.boundingBox()
      expect(box!.y + box!.height).toBeLessThanOrEqual(844)
    }
  })

  test('mobile menu expanded', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await gotoHydrated(page, '/about/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.screenshot({ path: 'test-results/screenshots/mobile-menu-open.png' })
  })

  test('home at 320 small mobile', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto('/')
    await page.screenshot({ path: 'test-results/screenshots/home-320.png', fullPage: true })
  })
})
