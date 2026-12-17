import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { gotoHydrated, settleAnimations } from './helpers'

const canvas = (page: import('@playwright/test').Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor)
const DARK = 'rgb(14, 23, 38)'
const LIGHT = 'rgb(248, 250, 252)'

test('dark is the default theme', async ({ page }) => {
  await gotoHydrated(page, '/')
  expect(await canvas(page)).toBe(DARK)
  await expect(page.getByRole('switch', { name: 'Dark theme' })).toHaveAttribute('aria-checked', 'true')
})

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
  test(`toggle switches theme and persists across pages and reloads @ ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await gotoHydrated(page, '/')
    const toggle = page.getByRole('switch', { name: 'Dark theme' })
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(await canvas(page)).toBe(LIGHT)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8fafc')

    // Survives a full reload (applied before paint by the inline script) and client navigation
    await page.reload()
    expect(await canvas(page)).toBe(LIGHT)
    await gotoHydrated(page, '/about/')
    expect(await canvas(page)).toBe(LIGHT)
    await expect(toggle).toHaveAttribute('aria-checked', 'false')

    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(await canvas(page)).toBe(DARK)
    await page.reload()
    expect(await canvas(page)).toBe(DARK)
  })
}

test('switch works from the keyboard', async ({ page }) => {
  await gotoHydrated(page, '/')
  const toggle = page.getByRole('switch', { name: 'Dark theme' })
  await toggle.focus()
  await page.keyboard.press('Space')
  await expect(toggle).toHaveAttribute('aria-checked', 'false')
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
})

test('saved light theme is applied before the page paints', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'light'))
  await page.goto('/', { waitUntil: 'commit' })
  await page.waitForSelector('body')
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light')
})

test.describe('light theme accessibility', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'axe runs once, in Chromium')

  for (const path of ['/', '/about/']) {
    for (const width of [390, 1440]) {
      test(`${path} @ ${width}px in light theme has no WCAG 2.2 A/AA violations`, async ({ page }) => {
        await page.addInitScript(() => localStorage.setItem('theme', 'light'))
        await page.setViewportSize({ width, height: 900 })
        await page.goto(path)
        await settleAnimations(page)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
        expect(results.violations.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([])
      })
    }
  }

  test('light theme screenshots', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'))
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.screenshot({ path: 'test-results/screenshots/home-390-light.png' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.screenshot({ path: 'test-results/screenshots/home-1440-light.png' })
  })
})
