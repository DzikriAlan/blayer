import { useEffect } from 'react'

import LandingFooter from './landingFooter'
import { LocaleProvider } from './landingLocale'
import LandingNav from './landingNav'

interface Props {
  children: React.ReactNode
}

// Elemen ber-data-reveal muncul bergantian saat pertama kali masuk layar
const useReveal = () => {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    items.forEach((item) => {
      const siblings = item.parentElement ? Array.from(item.parentElement.children).filter((child) => child.hasAttribute('data-reveal')) : [item]
      item.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(item), 5) * 90}ms`)
    })
    document.documentElement.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

export default function LandingShell({ children }: Props) {
  useReveal()
  return (
    <LocaleProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <LandingNav />
        <main className="flex w-full flex-1 flex-col items-center overflow-x-clip">{children}</main>
        <LandingFooter />
      </div>
    </LocaleProvider>
  )
}
