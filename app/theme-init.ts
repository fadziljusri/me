// Plain module (no Nuxt auto-imports) so both nuxt.config.ts and the app can import it.

export const THEME_STORAGE_KEY = 'theme'

/**
 * Runs inline in <head> before first paint so a saved light preference never flashes dark.
 * Dark is the default; only an explicit saved choice switches to light.
 */
export const themeInitScript = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')document.documentElement.dataset.theme='light'}catch(e){}`
