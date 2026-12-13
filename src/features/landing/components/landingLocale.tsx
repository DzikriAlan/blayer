import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from 'react'

import { LOCALE_KEY } from '@/shared/lib/themeScript'

import { COPY, type LandingCopy, type Locale } from './landingContent'

const STORAGE_KEY = LOCALE_KEY
const CHANGE_EVENT = 'blayer-locale-change'

interface LocaleValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: LandingCopy
}

const LocaleContext = createContext<LocaleValue>({ locale: 'en', setLocale: () => {}, t: COPY.en })

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

const readLocale = (): Locale => (window.localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en')

// Bahasa default Inggris (juga saat render server); pilihan pengunjung disimpan di localStorage
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => 'en' as Locale)

  useEffect(() => {
    document.documentElement.lang = locale
    // Teks sudah sesuai bahasa tersimpan: halaman boleh tampil
    if (locale === readLocale()) document.documentElement.classList.remove('locale-pending')
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next)
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }, [])

  const value = useMemo(() => ({ locale, setLocale, t: COPY[locale] }), [locale, setLocale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export const useLocale = () => useContext(LocaleContext)
