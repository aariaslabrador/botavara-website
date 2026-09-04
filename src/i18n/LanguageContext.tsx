import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Dictionary, Lang } from './types'
import { LanguageContext } from './context'
import es from './es'
import en from './en'

const dictionaries: Record<Lang, Dictionary> = { es, en }

const STORAGE_KEY = 'botavara-lang'

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // localStorage puede no estar disponible; usamos el valor por defecto.
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignorar si el almacenamiento no está disponible (modo privado, etc.).
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang: setLangState, t: dictionaries[lang] }), [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
