import { expect, test } from '@playwright/test'
import { gotoHydrated } from './helpers'

// Safari only tabs to links with Option+Tab (or with "Press Tab to highlight each item" enabled)
const tabKey = (browserName: string) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab')

const RESUME_URL = 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view'

test.describe('mobile navigation', () => {
  for (const width of [320, 390]) {
    test(`links show inline without a menu @ ${width}px`, async ({ page, browserName }) => {
      await page.setViewportSize({ width, height: 800 })
      await gotoHydrated(page, '/')
      const nav = page.getByRole('navigation', { name: 'Main' })
      await expect(page.getByRole('button', { name: /menu/i })).toHaveCount(0)
      for (const name of ['Home', 'About', /Resume/]) await expect(nav.getByRole('link', { name })).toBeVisible()
      await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
      await expect(nav.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', RESUME_URL)
      // The logo keeps its accessible name when the wordmark is visually hidden
      await expect(page.getByRole('link', { name: 'Fadzil Jusri' }).first()).toBeVisible()

      // Tab order: skip link → logo → Home → About → Resume
      for (let i = 0; i < 3; i++) await page.keyboard.press(tabKey(browserName))
      await expect(nav.getByRole('link', { name: 'Home' })).toBeFocused()

      await nav.getByRole('link', { name: 'About' }).click()
      await expect(page).toHaveURL(/\/about\/?$/)
      await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    })
  }
})

test.describe('desktop navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('links, active state and resume action', async ({ page }) => {
    await gotoHydrated(page, '/about/')
    const nav = page.getByRole('navigation', { name: 'Main' }).first()
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    await expect(nav.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current', 'page')
    await expect(nav.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', RESUME_URL)

    await nav.getByRole('link', { name: 'Home' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Fadzil Jusri')
  })

  test('every visible focus target has a visible focus indicator', async ({ page, browserName }) => {
    await gotoHydrated(page, '/')
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press(tabKey(browserName))
      const outline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement
        const style = getComputedStyle(el)
        return { tag: el.tagName, width: style.outlineWidth, style: style.outlineStyle }
      })
      expect(outline.style, `${outline.tag} focus outline`).not.toBe('none')
      expect(Number.parseFloat(outline.width)).toBeGreaterThanOrEqual(2)
    }
  })
})
