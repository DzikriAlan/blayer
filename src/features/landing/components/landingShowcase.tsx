import Image from 'next/image'
import { useState } from 'react'

import { cn } from '@/shared/lib/utils'
import { BrandMark, Icon } from './landingIcons'
import { useLocale } from './landingLocale'

const AVATAR = ['bg-gradient-to-b from-[#fb923c] to-[#ea580c]', 'bg-gradient-to-b from-[#6366f1] to-[#4338ca]']

// Mockup bergaya editor: rail produk di kiri, pratinjau browser di tengah, panel pilihan layar di kanan
export default function LandingShowcase() {
  const { t } = useLocale()
  const [productIndex, setProductIndex] = useState(0)
  const [screenIndex, setScreenIndex] = useState(0)
  const product = t.products[productIndex]
  const screen = product.screens[screenIndex]
  const labels = t.hero.showcase

  const pickProduct = (index: number) => {
    setProductIndex(index)
    setScreenIndex(0)
  }

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[24px] bg-[#f6f6f7] text-left shadow-[0_0_0_1px_#ececee,0_40px_80px_-40px_rgba(16,24,40,0.35)] lg:flex-row">
      {/* Rail produk */}
      <div className="flex items-center gap-2.5 border-b border-[#ececee] px-4 py-3 lg:w-[68px] lg:flex-col lg:border-b-0 lg:border-r lg:px-0 lg:py-5">
        <BrandMark className="h-9 w-9" />
        <span className="hidden h-px w-7 bg-[#e4e4e7] lg:block" />
        {t.products.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.name}
            aria-pressed={index === productIndex}
            onClick={() => pickProduct(index)}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-[10px] font-display text-[15px] font-semibold text-white transition-shadow',
              AVATAR[index % AVATAR.length],
              index === productIndex ? 'ring-2 ring-[#93b4ff] ring-offset-2 ring-offset-[#f6f6f7]' : 'opacity-80 hover:opacity-100',
            )}
          >
            {item.name[0]}
          </button>
        ))}
        <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-[10px] text-muted-foreground shadow-[0_0_0_1px_#e4e4e7]">
          <Icon.plus className="h-4 w-4" />
        </span>
      </div>

      {/* Pratinjau */}
      <div className="bg-dots flex min-w-0 flex-1 flex-col gap-4 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <a href="#templates" className="flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13.5px] font-medium text-primary shadow-[0_0_0_1px_#ececee,0_1px_2px_rgba(16,24,40,0.05)]">
            <Icon.arrow className="h-3.5 w-3.5 rotate-180" />
            {labels.back}
          </a>
          <span aria-hidden className="hidden items-center gap-1 rounded-[10px] bg-white/70 p-1 shadow-[0_0_0_1px_#ececee] sm:flex">
            <span className="flex h-7 w-8 items-center justify-center rounded-[7px] bg-white text-ink shadow-[0_0_0_1px_#e4e4e7]">
              <Icon.monitor className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-8 items-center justify-center text-muted-foreground">
              <Icon.phone className="h-3.5 w-3.5" />
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <span className="anim-ping h-2 w-2 rounded-full bg-[#22c55e]" />
            {labels.live}
          </span>
        </div>
        <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_#ececee,0_20px_40px_-24px_rgba(16,24,40,0.3)]">
          <div className="relative flex h-10 items-center border-b border-[#f0f0f2] px-4">
            <span className="flex gap-1.5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
              ))}
            </span>
            <span className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate rounded-md bg-[#f4f4f5] px-3 py-1 text-[12.5px] text-muted-foreground">{product.id}.blayer.site</span>
          </div>
          <div className="relative aspect-[4/3]">
            <Image key={screen.image} src={screen.image} alt={`${product.name} — ${screen.label}`} fill priority sizes="(min-width: 1024px) 720px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </div>

      {/* Panel kanan */}
      <div className="hidden flex-col bg-white p-4 lg:m-3 lg:flex lg:w-[300px] lg:rounded-[18px] lg:shadow-[0_0_0_1px_#ececee,0_12px_32px_-16px_rgba(16,24,40,0.2)]">
        <div className="flex items-center gap-3 border-b border-[#f0f0f2] pb-4">
          <span className="btn-blue anim-sheen h-9 w-9 rounded-[10px] px-0">
            <Icon.layers className="h-4 w-4" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[15.5px] font-medium text-ink">{product.name}</span>
            <span className="truncate text-[13px] text-muted-foreground">{product.category}</span>
          </span>
          <span className="ml-auto font-display text-[20px] font-medium tracking-[-0.02em] text-ink">{product.price}</span>
        </div>
        <span className="mt-4 flex items-center gap-2 text-[14.5px] font-medium text-ink">
          <Icon.images className="h-4 w-4 text-muted-foreground" />
          {labels.screens}
        </span>
        <div role="tablist" aria-label={labels.screens} className="mt-3 grid grid-cols-2 gap-2.5">
          {product.screens.map((item, index) => (
            <button
              key={item.image}
              type="button"
              role="tab"
              aria-selected={index === screenIndex}
              onClick={() => setScreenIndex(index)}
              className={cn(
                'flex flex-col gap-1.5 rounded-[12px] p-1.5 text-left transition-shadow',
                index === screenIndex ? 'shadow-[0_0_0_1.5px_#3b82f6,0_6px_16px_-8px_rgba(59,130,246,0.5)]' : 'shadow-[0_0_0_1px_#ececee] hover:shadow-[0_0_0_1px_#d4d4d8]',
              )}
            >
              <span className="relative aspect-[4/3] overflow-hidden rounded-[7px] bg-[#f4f4f6]">
                <Image src={item.image} alt="" fill sizes="140px" className="object-cover object-left-top" />
              </span>
              <span className="truncate px-0.5 text-[12.5px] text-nav">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-auto flex gap-2 pt-4">
          <a href="#templates" className="btn-light h-10 flex-1 rounded-[10px] px-3 text-[14px]">
            {labels.preview}
          </a>
          <a href="#pricing" className="btn-blue anim-sheen h-10 flex-[1.6] rounded-[10px] px-3 text-[14px]">
            {labels.buy}
          </a>
        </div>
      </div>
    </div>
  )
}
