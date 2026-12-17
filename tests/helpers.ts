import type { Page } from '@playwright/test'

export const PAGES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about/' },
] as const

export const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  // Either side of the layout breakpoints (640, 768, 1024, 1280)
  { width: 639, height: 900 },
  { width: 640, height: 900 },
  { width: 767, height: 1024 },
  { width: 1023, height: 768 },
  { width: 1279, height: 800 },
  // Mobile landscape
  { width: 844, height: 390 },
] as const

/** Layout problems measured in the rendered page. */
export function measureLayout(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect()
      return r.width > 1 && r.height > 1 && el.checkVisibility()
    }
    const describe = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}"`

    const overflowX = document.documentElement.scrollWidth - vw

    const outside = [...document.querySelectorAll('body *')]
      .filter(el => visible(el) && el.getBoundingClientRect().right > vw + 1)
      .map(describe)

    const clipped = [...document.querySelectorAll('h1, h2, h3, p, li, a, button, span, time')]
      .filter(el => visible(el) && getComputedStyle(el).overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1)
      .map(describe)

    const smallTargets = [...document.querySelectorAll('a[href], button')]
      .filter(visible)
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return Math.min(r.width, r.height) < 44
      })
      .map(el => `${describe(el)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`)

    const smallText = [...document.querySelectorAll('p, li, a, span, h1, h2, h3')]
      .filter(el => visible(el) && el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim()))
      .filter(el => Number.parseFloat(getComputedStyle(el).fontSize) < 14)
      .map(describe)

    return { overflowX, outside, clipped, smallTargets, smallText }
  })
}

/** Navigate and wait until Vue has hydrated, so click and keyboard handlers are attached. */
export async function gotoHydrated(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => Boolean((document.querySelector('#__nuxt') as { __vue_app__?: unknown } | null)?.__vue_app__))
}

/** Wait for time-based entrance animations to finish (scroll-driven ones never "finish"). */
export async function settleAnimations(page: Page) {
  await page.evaluate(() => Promise.all(document.getAnimations()
    .filter(a => a.timeline instanceof DocumentTimeline)
    .map(a => a.finished.catch(() => {}))))
}
