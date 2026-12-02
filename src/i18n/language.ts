import { createContext, useContext } from 'react' // Shared language state and its consumer hook

import type { Messages } from './messages.ts' // Shape of one language's UI copy

// CONSTANTS
export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'en', label: 'EN', name: 'English' },
]

export const LANGUAGE_STORAGE_KEY = 'portafolio-language' // Key in localStorage for the chosen language

export const DATE_LOCALES: Record<Language, string> = { es: 'es-MX', en: 'en-US' } // Intl locale per language

export const LanguageContext = createContext<LanguageContextValue | null>(null)

// TYPES
export type Language = 'es' | 'en'

export type LocalizedText = Record<Language, string> // Same text written in every supported language

export type LanguageOption = {
  id: Language // Language identifier stored in localStorage and <html lang>
  label: string // Short code shown in the switcher
  name: string // Native language name for assistive technology
}

export type LanguageContextValue = {
  language: Language // Active language
  messages: Messages // UI copy for the active language
  changeLanguage: (nextLanguage: Language) => void // Switches and persists the language
}

// FUNCTIONS
// Checks that a stored or detected value is a supported language
function isLanguage(value: unknown): value is Language {
  return LANGUAGE_OPTIONS.some((option) => option.id === value)
}

// Picks a plain string as-is or the variant written for the active language
export function localize(value: string | LocalizedText, language: Language): string {
  if (typeof value === 'string') {
    return value
  }

  return value[language]
}

// Uses the saved choice first, then the browser preference; Spanish speakers get Spanish, everyone else English
export function readInitialLanguage(): Language {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (isLanguage(savedLanguage)) {
    return savedLanguage
  }

  const prefersSpanish = navigator.languages.some((browserLanguage) =>
    browserLanguage.toLowerCase().startsWith('es'),
  )

  return prefersSpanish ? 'es' : 'en'
}

// ENTRY POINT
// Reads the active language and its UI copy from the nearest LanguageProvider
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}
