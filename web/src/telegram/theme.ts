import { supports, type WebApp } from './webapp'

/** Reads a colour token from src/index.css, e.g. --ground → "#eceff4". */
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

  const ground = token(root, '--ground', '#eceff4')
  try {
    if (supports(tg, 'headerColor')) {
      tg.setHeaderColor(ground)
      tg.setBackgroundColor(ground)
    }
    if (supports(tg, 'bottomBarColor')) tg.setBottomBarColor(ground)
  } catch {
    // Older clients reject custom colours; the default chrome is fine.
  }
}
