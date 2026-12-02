"use client"

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

export type Lang = "es" | "en"

interface LanguageContextValue {
  lang: Lang
  setLang: (next: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "es",
  setLang: () => {},
  toggleLang: () => {},
})

const STORAGE_KEY = "maxitodev_lang"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es")

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const queryLang = params.get("lang")
      if (queryLang === "en" || queryLang === "es") {
        setLangState(queryLang)
        window.localStorage.setItem(STORAGE_KEY, queryLang)
        return
      }

      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === "en" || saved === "es") {
        setLangState(saved)
        return
      }

      const browserLang = (navigator.language || "").toLowerCase()
      if (browserLang.startsWith("en")) {
        setLangState("en")
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "es"
  }, [lang])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }

  const toggleLang = () => setLang(lang === "es" ? "en" : "es")

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
