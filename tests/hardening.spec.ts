import { expect, test } from '@playwright/test'
import { gotoHydrated } from './helpers'

test.describe('edge cases', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Behaviour checks run once')

  test('unknown URLs show the branded 404 with navigation back', async ({ page }) => {
    const response = await page.goto('/no-such-page')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page doesn’t exist')
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    await page.waitForFunction(() => Boolean((document.querySelector('#__nuxt') as { __vue_app__?: unknown } | null)?.__vue_app__))
    await page.getByRole('link', { name: 'Read about me' }).click()
    await expect(page).toHaveURL(/\/about\/?$/)
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('This page doesn’t exist')
  })

  test('copy email puts the address on the clipboard and announces it', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await gotoHydrated(page, '/about/')
    const contact = page.locator('section[aria-labelledby="contact-title"]')
    await contact.getByRole('button', { name: 'Copy email', exact: true }).click()
    await expect(contact.getByRole('button', { name: 'Copied', exact: true })).toBeVisible()
    await expect(contact.getByRole('status')).toHaveText(/Email address copied/)
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('fadziljusri@gmail.com')
  })

  test('printing About shows every section in dark-on-white text', async ({ page }) => {
    await gotoHydrated(page, '/about/')
    await page.emulateMedia({ media: 'print' })
    const hidden = await page.locator('.reveal').evaluateAll(els => els.filter(el => getComputedStyle(el).opacity !== '1').length)
    expect(hidden).toBe(0)
    const color = await page.locator('#journey-title').evaluate(el => getComputedStyle(el).color)
    expect(color).toBe('rgb(17, 24, 39)')
    await expect(page.getByRole('switch')).toBeHidden()
  })

  test('Home has a compact copy-email button beside Email me', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await gotoHydrated(page, '/')
    await page.locator('main').getByRole('button', { name: 'Copy email address' }).click()
    await expect(page.locator('main').getByRole('button', { name: 'Email address copied' })).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('fadziljusri@gmail.com')
  })

  test('404 follows the saved light theme', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'))
    await page.goto('/no-such-page')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })

  test('role titles are headings with machine-readable dates', async ({ page }) => {
    await page.goto('/about/')
    await expect(page.getByRole('heading', { level: 4, name: 'Frontend Developer' })).toBeVisible()
    await expect(page.locator('time[datetime="2023-03"]')).toHaveText(['Mar 2023', 'Mar 2023'])
    await expect(page.locator('time[datetime="2025-07"]')).toHaveText('Jul 2025')
  })
})
