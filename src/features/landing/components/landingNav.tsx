import Link from 'next/link'

import { Wordmark } from './landingIcons'
import LandingLanguageSwitch from './landingLanguageSwitch'
import { useLocale } from './landingLocale'
import LandingThemeSwitch from './landingThemeSwitch'

// Header lengket, putih tembus pandang dengan blur dan garis bawah tipis
export default function LandingNav() {
  const { t } = useLocale()
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md dark:border-transparent dark:bg-[#000001]/80">
      <div className="relative mx-auto flex h-16 max-w-page items-center justify-between px-5 min-[1152px]:px-0">
        <Link href="/" aria-label="Blayer home">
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
        </div>
      </div>
    </header>
  )
}
