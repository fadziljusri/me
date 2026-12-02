import { profile } from '../data/profile'

/**
 * Completed years of professional experience since the career start month.
 * The start month counts as a full month, so October 2017 → 10 completed
 * years from October 2027.
 */
export function completedYearsSince(start: { year: number, month: number }, now = new Date()): number {
  const months = (now.getFullYear() - start.year) * 12 + (now.getMonth() + 1 - start.month)
  return Math.max(0, Math.floor(months / 12))
}

/**
 * Years of experience, computed live like the original "17 years" display.
 * The prerendered HTML holds the build-time value; the browser recalculates
 * after hydration so an older build never shows a stale number.
 */
export function useExperienceYears() {
  const years = ref(completedYearsSince(profile.careerStart))
  onMounted(() => {
    years.value = completedYearsSince(profile.careerStart)
  })
  return years
}

/** Current year for the footer, refreshed in the browser for the same reason. */
export function useCurrentYear() {
  const year = ref(new Date().getFullYear())
  onMounted(() => {
    year.value = new Date().getFullYear()
  })
  return year
}
