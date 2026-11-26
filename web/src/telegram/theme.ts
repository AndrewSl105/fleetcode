import { supports, type WebApp } from './webapp'

/** Reads a colour token from src/index.css, e.g. --jungle → "#eceeea". */
function token(root: HTMLElement, name: string, fallback: string) {
  return getComputedStyle(root).getPropertyValue(name).trim() || fallback
}

/**
 * The Mini App is light only, like the browser app: Telegram's colorScheme and
 * themeParams are not followed, and the native chrome is painted with the
 * light gray background (docs/DECISIONS.md, Web).
 */
export function applyTelegramTheme(tg: WebApp, root: HTMLElement = document.documentElement) {
  root.classList.remove('dark')
  root.style.colorScheme = 'light'

  const jungle = token(root, '--jungle', '#eceeea')
  try {
    if (supports(tg, 'headerColor')) {
      tg.setHeaderColor(jungle)
      tg.setBackgroundColor(jungle)
    }
    if (supports(tg, 'bottomBarColor')) tg.setBottomBarColor(jungle)
  } catch {
    // Older clients reject custom colours; the default chrome is fine.
  }
}
