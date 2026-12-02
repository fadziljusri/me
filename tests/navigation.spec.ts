import { expect, test } from '@playwright/test'
import { gotoHydrated } from './helpers'

// Safari only tabs to links with Option+Tab (or with "Press Tab to highlight each item" enabled)
const tabKey = (browserName: string) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab')

const RESUME_URL = 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view'

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('menu button is keyboard reachable and toggles the disclosure', async ({ page, browserName }) => {
    await gotoHydrated(page, '/')
    const button = page.getByRole('button', { name: 'Open menu' })
    const menu = page.locator('#mobile-menu')

    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await expect(button).toHaveAttribute('aria-controls', 'mobile-menu')
    await expect(menu).toBeHidden()

    // Closed menu links are not focusable: tabbing goes skip link → logo → theme toggle → menu button
    for (let i = 0; i < 4; i++) await page.keyboard.press(tabKey(browserName))
    await expect(button).toBeFocused()

    await page.keyboard.press('Enter')
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')

    // Escape closes and returns focus to the button
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  })

  test('selecting a destination navigates and closes the menu', async ({ page }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#mobile-menu').getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/\/about\/?$/)
    await expect(page.locator('#mobile-menu')).toBeHidden()
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
  })

  test('menu resume link is the permanent CV URL', async ({ page }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const resume = page.locator('#mobile-menu').getByRole('link', { name: /Resume/ })
    await expect(resume).toHaveAttribute('href', RESUME_URL)
    await expect(resume).toHaveAttribute('target', '_blank')
  })
})

test.describe('desktop navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('links, active state and resume action', async ({ page }) => {
    await gotoHydrated(page, '/about/')
    const nav = page.getByRole('navigation', { name: 'Main' }).first()
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden()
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
