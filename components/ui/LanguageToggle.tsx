"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export type Language = "de" | "en"

export interface LanguageToggleProps {
  defaultLanguage?: Language
  onChange?: (language: Language) => void
  className?: string
}

export function LanguageToggle({
  defaultLanguage = "de",
  onChange,
  className = "",
}: LanguageToggleProps) {
  const router = useRouter()
  const [language, setLanguage] = useState<Language>(defaultLanguage)

  const handleToggle = (newLang: Language) => {
    if (newLang !== language) {
      setLanguage(newLang)
      document.cookie = `locale=${newLang}; path=/; max-age=31536000; samesite=lax`
      router.refresh()
      onChange?.(newLang)
    }
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <button
        onClick={() => handleToggle("de")}
        className={`px-2 py-1 text-sm font-medium rounded transition-all duration-200 cursor-pointer ${
          language === "de"
            ? "bg-accent text-white"
            : "text-text-secondary hover:text-text-primary"
        }`}
        aria-label="Deutsch"
      >
        DE
      </button>
      <span className="text-text-muted">/</span>
      <button
        onClick={() => handleToggle("en")}
        className={`px-2 py-1 text-sm font-medium rounded transition-all duration-200 cursor-pointer ${
          language === "en"
            ? "bg-accent text-white"
            : "text-text-secondary hover:text-text-primary"
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  )
}
