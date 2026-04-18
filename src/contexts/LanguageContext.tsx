'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { translations, Lang, Translations } from '@/lib/i18n'

interface LanguageContextType {
  lang: Lang
  t: Translations
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('th')
  const toggle = () => setLang((l) => (l === 'th' ? 'en' : 'th'))
  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang] as Translations, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
