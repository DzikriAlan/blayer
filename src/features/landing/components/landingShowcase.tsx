import Image from 'next/image'

import { useLocale } from './landingLocale'

// Hero langsung menampilkan layar template portofolio (Holdings) tanpa bingkai browser, seperti animos
export default function LandingShowcase() {
  const { t } = useLocale()
  const product = t.products.find((item) => item.id === 'holdings') ?? t.products[0]
  const screen = product.screens[0]

  return (
    <div className="overflow-hidden rounded-[16px] bg-card shadow-[0_0_0_1px_var(--c-line),0_40px_80px_-40px_rgba(16,24,40,0.35)] dark:shadow-[0_0_0_1px_var(--c-line),0_40px_100px_-40px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[16/10]">
        <Image src={screen.image} alt={`${product.name} — ${screen.label}`} fill priority placeholder="blur" sizes="(min-width: 1024px) 800px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  )
}
