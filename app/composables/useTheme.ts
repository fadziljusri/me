export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'
const THEME_COLORS: Record<Theme, string> = { dark: '#0e1726', light: '#f8fafc' }

/**
 * Runs inline in <head> before first paint so a saved light preference never flashes dark.
 * Dark is the default; only an explicit saved choice switches to light.
 */
export const themeInitScript = `try{if(localStorage.getItem('${STORAGE_KEY}')==='light')document.documentElement.dataset.theme='light'}catch(e){}`

/** Current theme with a toggle that updates <html data-theme>, localStorage and the browser theme colour. */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'dark')

  function apply(value: Theme) {
    theme.value = value
    document.documentElement.dataset.theme = value
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[value])
  }

  function toggle() {
    const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
    // Crossfade the whole page where supported; instant otherwise or with reduced motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reducedMotion) document.startViewTransition(() => apply(next))
    else apply(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    }
    catch {
      // Storage unavailable (private mode): the theme still applies for this visit
    }
  }

  onMounted(() => {
    // Sync with whatever the inline script applied before hydration
    apply(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  })

  return { theme, toggle }
}
