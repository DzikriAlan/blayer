import Link from 'next/link'

import { Wordmark } from './landingIcons'
import { useLocale } from './landingLocale'

export default function LandingFooter() {
  const { t } = useLocale()
  return (
    <footer className="w-full border-t border-border">
      <div className="mx-auto flex max-w-page flex-col gap-12 px-5 pb-10 pt-14 min-[1152px]:px-0 md:flex-row md:justify-between">
        <div className="flex max-w-[260px] flex-col gap-3">
          <Link href="/" aria-label="Blayer home" className="flex h-10 w-fit items-center">
            <Wordmark />
          </Link>
          <p className="m-0 text-[14px] leading-[1.5] text-muted-foreground">{t.footer.tagline}</p>
        </div>
        <div className="grid grid-cols-3 gap-x-6 gap-y-8 sm:gap-16">
          {t.footer.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="m-0 text-[14px] font-medium text-ink">{group.title}</h3>
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="inline-flex min-h-[30px] items-center text-[14px] text-muted-foreground transition-colors hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-auto m-0 max-w-page px-5 pb-10 text-[13px] text-slate min-[1152px]:px-0">© 2026 Blayer</p>
    </footer>
  )
}
