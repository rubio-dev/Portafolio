import { useCallback, useEffect, useMemo, useState } from 'react' // Language state, document sync, and stable context value
import type { ReactNode } from 'react' // Children typing

import { LANGUAGE_STORAGE_KEY, LanguageContext, readInitialLanguage } from './language.ts' // Language detection and context
import type { Language } from './language.ts' // Supported language identifiers
import { MESSAGES } from './messages.ts' // UI copy for every supported language

// ENTRY POINT
// Provides the active language to the whole app and keeps <html> in sync with it
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readInitialLanguage)
  const messages = MESSAGES[language]

  // Persist only explicit choices so the browser preference keeps working until the visitor picks one
  const changeLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage)
    setLanguage(nextLanguage)
  }, [])

  // Reflect the language for screen readers, translation tools, and search engines
  useEffect(() => {
    document.documentElement.lang = language
    document.querySelector('meta[name="description"]')?.setAttribute('content', messages.meta.description)
  }, [language, messages])

  const contextValue = useMemo(
    () => ({ language, messages, changeLanguage }),
    [language, messages, changeLanguage],
  )

  return <LanguageContext value={contextValue}>{children}</LanguageContext>
}
