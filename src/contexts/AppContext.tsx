// ✨ Unified App context: language + theme
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { translations, type Lang, type TranslationKey } from '../i18n/translations'

interface AppContextValue {
  // Language
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TranslationKey) => string

  // Theme
  theme: 'dark' | 'light'
  toggleTheme: () => void
  isDark: boolean
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  // ✨ Default language: Uzbek
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem('aw_lang') as Lang) ?? 'uz'
  })

  // ✨ Default theme: dark
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('aw_theme') as 'dark' | 'light') ?? 'dark'
  })

  // Apply theme to <html>
  useEffect(() => {
    const html = document.documentElement
    if (theme === 'dark') {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.add('light')
      html.classList.remove('dark')
    }
    localStorage.setItem('aw_theme', theme)
  }, [theme])

  // Persist language
  useEffect(() => {
    localStorage.setItem('aw_lang', lang)
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  // ✨ Translation function
  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[lang][key] ?? translations['uz'][key] ?? key
    },
    [lang]
  )

  return (
    <AppContext.Provider value={{ lang, setLang, t, theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </AppContext.Provider>
  )
}

// ✨ Hook for easy access
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
