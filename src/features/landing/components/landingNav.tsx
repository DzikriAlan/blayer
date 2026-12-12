import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/shared/lib/utils'
import { Wordmark } from './landingIcons'
import LandingLanguageSwitch from './landingLanguageSwitch'
import { useLocale } from './landingLocale'
import LandingThemeSwitch from './landingThemeSwitch'

// Header lengket; di bawah 1024px tautan pindah ke menu yang dibuka dari tombol garis tiga
export default function LandingNav() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Tutup menu dengan Escape, klik di luar header, atau saat layar melebar ke desktop
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md dark:border-b-0 dark:bg-[#000001]/85">
      <div className="relative mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-5 min-[1152px]:px-0">
        <Link href="/" aria-label="Blayer home" className="flex h-10 shrink-0 items-center">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {t.nav.links.map((link) => (
            <Link key={link.href} href={`/${link.href}`} className="whitespace-nowrap rounded-lg px-3 py-[7px] text-[14.5px] text-nav transition-colors hover:bg-muted hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LandingThemeSwitch />
          <LandingLanguageSwitch />
          <Link href="/#templates" className="btn-dark hidden h-[34px] rounded-[10px] px-3.5 text-[14.5px] sm:inline-flex">
            {t.nav.cta}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-muted text-ink lg:hidden"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden>
              {open ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu ponsel dan tablet */}
      <div
        id="landing-menu"
        hidden={!open}
        className={cn('absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-5 pt-2 shadow-[0_24px_40px_-24px_rgba(16,24,40,0.25)] dark:border-[color:var(--c-line)] lg:hidden')}
      >
        <nav aria-label="Main mobile" className="mx-auto flex max-w-page flex-col">
          {t.nav.links.map((link) => (
            <Link key={link.href} href={`/${link.href}`} onClick={() => setOpen(false)} className="flex h-12 items-center border-b border-border text-[16px] text-ink last:border-b-0">
              {link.label}
            </Link>
          ))}
          <Link href="/#templates" onClick={() => setOpen(false)} className="btn-dark mt-3 h-11 rounded-[12px] px-4 text-[15px] sm:hidden">
            {t.nav.cta}
          </Link>
        </nav>
      </div>
    </header>
  )
}
