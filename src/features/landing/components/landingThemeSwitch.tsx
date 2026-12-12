import { useEffect, useSyncExternalStore } from 'react'

import { cn } from '@/shared/lib/utils'
import { useLocale } from './landingLocale'

export const THEME_KEY = 'blayer-theme'
const CHANGE_EVENT = 'blayer-theme-change'

// Dijalankan di <head> sebelum halaman tampil supaya tidak berkedip: pilihan tersimpan, kalau belum ada ikut sistem
export const THEME_SCRIPT = `try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}`

const subscribe = (onChange: () => void) => {
  const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null
  // Ikuti perubahan tema sistem selama pengunjung belum memilih sendiri
  const onSystem = () => {
    if (window.localStorage.getItem(THEME_KEY)) return
    document.documentElement.classList.toggle('dark', Boolean(media?.matches))
    onChange()
  }
  media?.addEventListener('change', onSystem)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    media?.removeEventListener('change', onSystem)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

const readDark = () => document.documentElement.classList.contains('dark')

const preferredDark = () => {
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved === 'dark'
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches
}

const SunIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden>
    <circle cx="8" cy="8" r="2.8" />
    <path d="M8 1.6v1.3M8 13.1v1.3M14.4 8h-1.3M2.9 8H1.6M12.5 3.5l-.9.9M4.4 11.6l-.9.9M12.5 12.5l-.9-.9M4.4 4.4l-.9-.9" />
  </svg>
)

const MoonIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" aria-hidden>
    <path d="M13.6 9.6A5.8 5.8 0 0 1 6.4 2.4a5.8 5.8 0 1 0 7.2 7.2z" />
  </svg>
)

// Tombol kecil terang / gelap di header, sebelah EN / ID
export default function LandingThemeSwitch({ className }: { className?: string }) {
  const { t } = useLocale()
  const dark = useSyncExternalStore(subscribe, readDark, () => false)

  // Pastikan kelas tema tetap terpasang setelah halaman selesai dimuat
  useEffect(() => {
    document.documentElement.classList.toggle('dark', preferredDark())
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }, [])

  const toggle = () => {
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.classList.toggle('dark', !dark)
    window.localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark')
    window.dispatchEvent(new Event(CHANGE_EVENT))
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t.nav.toLight : t.nav.toDark}
      title={dark ? t.nav.toLight : t.nav.toDark}
      className={cn('flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-muted text-nav transition-colors hover:text-ink', className)}
    >
      {dark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
    </button>
  )
}
