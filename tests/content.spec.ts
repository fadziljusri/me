import { expect, test } from '@playwright/test'
import { completedYearsSince } from '../app/utils/experience'

const RESUME_URL = 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view'
const CREDENTIAL_URL = 'https://stripecertifications.credential.net/65c8a645-6630-4242-a333-f31f4cbaec51#acc.I31v4cpq'
const START = { year: 2017, month: 10 }

test.describe('experience calculation', () => {
  const cases: [string, number][] = [
    ['2017-10-15', 0],
    ['2018-09-30', 0],
    ['2018-10-01', 1],
    ['2026-12-03', 9],
    ['2027-09-30', 9],
    ['2027-10-01', 10],
  ]
  for (const [date, years] of cases) {
    test(`${date} → ${years} years`, () => {
      expect(completedYearsSince(START, new Date(`${date}T12:00:00`))).toBe(years)
    })
  }
})

test.describe('content accuracy', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Content checks run once')

  test('home shows current facts and the permanent resume link', async ({ page }) => {
    await page.goto('/')
    const years = completedYearsSince(START)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fadzil Jusri.')
    await expect(page.getByText('Full-Stack Software Engineer').first()).toBeVisible()
    await expect(page.getByText(`${years}+ years`).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /View Resume/ })).toHaveAttribute('href', RESUME_URL)
  })

  test('about shows career facts without outdated or overstated claims', async ({ page }) => {
    await page.goto('/about/')
    const body = page.locator('body')
    for (const outdated of ['17 years', 'IT geek', 'Looking for an opportunity', 'Kuala Lumpur', '%']) {
      await expect(body).not.toContainText(outdated)
    }
    // Interim Team Lead is a responsibility, never a role title
    await expect(page.locator('#journey-title ~ div h3, #journey-title ~ div p.font-bold')).not.toContainText(['Interim'])
    await expect(page.getByText('Full-Stack Engineer', { exact: true })).toHaveCount(2)
    await expect(page.getByText('Frontend Developer', { exact: true })).toHaveCount(1)
    await expect(body).toContainText('DASH, which reached 100,000 jobs created in its first year')
    await expect(page.getByRole('link', { name: /Verify credential/ })).toHaveAttribute('href', CREDENTIAL_URL)
    for (const link of await page.getByRole('link', { name: /Resume/ }).all()) {
      await expect(link).toHaveAttribute('href', RESUME_URL)
    }
  })

  test('footer year is current', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('footer')).toContainText(`© ${new Date().getFullYear()} Fadzil Jusri`)
  })
})

test.describe('works without JavaScript (prerendered HTML)', () => {
  test.use({ javaScriptEnabled: false })

  for (const path of ['/', '/about/']) {
    test(`${path} renders content and icons from static HTML`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      expect(await page.locator('svg.svg-inline--fa').count()).toBeGreaterThan(5)
    })
  }
})
