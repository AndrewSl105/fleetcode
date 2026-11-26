import { createContext, useContext, useEffect, type ReactNode } from 'react'

/**
 * The app is light only: light gray with a dark green accent (docs/SPEC-web.md
 * section 7). There is no dark theme and no theme setting; Telegram's dark
 * scheme is not followed either (docs/DECISIONS.md, Web).
 */
type ThemeState = { resolved: 'light' }

const ThemeContext = createContext<ThemeState>({ resolved: 'light' })

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove('dark')
    document.documentElement.style.colorScheme = 'light'
  }, [])
  return <ThemeContext.Provider value={{ resolved: 'light' }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
