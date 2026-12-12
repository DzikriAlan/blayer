import Image from 'next/image'

import { cn } from '@/shared/lib/utils'
import LandingDatePicker from './landingDatePicker'
import LandingHeading from './landingHeading'
import LandingMagneticTitle from './landingMagneticTitle'
import { BrandMark, Icon } from './landingIcons'
import { useLocale } from './landingLocale'
import LandingShowcase from './landingShowcase'
import { STACK_ICONS } from './landingStackIcons'

const CONTAINER = 'mx-auto w-full max-w-page px-5 min-[1152px]:px-0'
// Cahaya biru lembut di belakang ilustrasi
const GLOW = 'bg-[radial-gradient(60%_60%_at_50%_0%,rgba(59,130,246,0.12),transparent_70%)] dark:bg-[radial-gradient(60%_60%_at_50%_0%,rgba(59,130,246,0.05),transparent_70%)]'
const tile = 'rounded-[8px] bg-card shadow-[0_0_0_1px_var(--c-line),0_1px_2px_rgba(16,24,40,0.05)]'

export function LandingHero() {
  const { t } = useLocale()

  return (
    <section id="start" aria-label="Intro" className="relative w-full scroll-mt-16 overflow-hidden dark:bg-[linear-gradient(#000001_8%,#111114_72%,hsl(var(--background)))]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_45%_at_15%_35%,rgba(59,130,246,0.07),transparent_70%),radial-gradient(40%_45%_at_85%_25%,rgba(59,130,246,0.08),transparent_70%),radial-gradient(50%_40%_at_50%_0%,rgba(59,130,246,0.06),transparent_70%)] dark:hidden" />
      {/* Mode gelap: latar tetap gelap, hanya sorotan putih tipis di atas dan garis cahaya halus */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(55%_38%_at_50%_0%,rgba(255,255,255,0.045),transparent_75%)] dark:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)] dark:block" />
      <div className={cn(CONTAINER, 'relative flex flex-col items-center pt-[72px] text-center')}>
        <a href="#templates" className="flex h-8 items-center gap-1.5 rounded-full bg-card pl-3.5 pr-3 text-[13.5px] font-medium text-ink shadow-[0_0_0_1px_var(--c-line),0_1px_2px_rgba(16,24,40,0.05)] transition-shadow hover:shadow-[0_0_0_1px_var(--c-line-hover),0_2px_6px_rgba(16,24,40,0.08)]">
          {t.hero.badge}
          <Icon.arrow className="h-3.5 w-3.5" />
        </a>
        <LandingMagneticTitle text={t.hero.title} className="m-0 mt-6 max-w-[1080px] text-balance font-display text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[68px]" />
        <p className="m-0 mt-5 max-w-[460px] text-pretty text-[17px] leading-[1.55] text-muted-foreground sm:text-lead">{t.hero.lead}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#templates" className="btn-dark anim-sheen sheen-dark h-[46px] rounded-full px-6 text-[15.5px]">
            {t.hero.primary}
          </a>
          <a href="#pricing" className="btn-light h-[46px] rounded-full px-6 text-[15.5px]">
            {t.hero.secondary}
          </a>
        </div>

        <div className="relative mt-14 w-[calc(100%+20px)] max-w-[800px] pb-[40px] sm:w-[800px] sm:max-w-[calc(100vw-40px)] sm:pb-[72px]">
          <div aria-hidden className="pointer-events-none absolute -inset-x-20 -top-10 bottom-10 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(59,130,246,0.12),transparent_70%)] dark:hidden" />
          <div className="relative z-10">
            <LandingShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}

export function LandingTrusted() {
  const { t } = useLocale()
  return (
    <section aria-label={t.stack.label} className={cn(CONTAINER, 'flex flex-col items-center gap-6 pb-24 pt-20')}>
      <p className="m-0 text-[13.5px] text-muted-foreground">{t.stack.label}</p>
      <ul className="m-0 grid w-full list-none grid-cols-2 items-center gap-6 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {t.stack.items.map((name, index) => {
          const StackIcon = STACK_ICONS[index]
          return (
            <li key={name} data-reveal className="flex items-center justify-center gap-2.5 text-[#9b9ca3] transition-colors hover:text-ink">
              <StackIcon className="h-[22px] w-[22px] shrink-0" />
              <span className="font-display text-[20px] font-semibold tracking-[-0.03em]">{name}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function LandingTemplates() {
  const { t } = useLocale()
  const cards = t.products.flatMap((product) => product.screens.map((screen) => ({ ...screen, product })))
  // Dua baris berlawanan arah dengan urutan berbeda supaya kartu yang sama tidak sejajar
  const rows = [cards, [...cards.slice(4), ...cards.slice(0, 4)].reverse()]
  return (
    <section id="templates" aria-label={t.nav.links[0].label} className="relative w-full scroll-mt-16 overflow-hidden bg-[#0a0a0b] pb-24 pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(50%_70%_at_30%_0%,rgba(59,130,246,0.22),transparent_70%)]" />
      <LandingHeading tone="dark" className={cn(CONTAINER, 'relative')} title={t.templates.title} subtitle={t.templates.subtitle}>
        <a href="#templates" className="btn-light mt-4 h-10 rounded-[10px] px-4 text-[15px]">
          <Icon.search className="h-4 w-4" />
          {t.templates.preview}
        </a>
      </LandingHeading>
      <div className="marquee-fade pointer-events-none relative mt-14 flex select-none flex-col gap-5">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="marquee-row overflow-hidden">
            <ul className={cn('marquee m-0 flex w-max list-none p-0', rowIndex === 1 && 'marquee-reverse')}>
              {[...row, ...row].map((card, index) => (
                <li key={index} aria-hidden={index >= row.length} className="flex w-[250px] shrink-0 flex-col gap-2.5 pr-4 sm:w-[316px]">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
                    <Image src={card.image} alt={index >= row.length ? '' : `${card.product.name} — ${card.label}`} fill sizes="300px" className="object-cover object-left-top" />
                  </div>
                  <p className="m-0 flex items-baseline gap-2 text-[14px]">
                    <span className="font-medium text-[#fafafa]">{card.product.name}</span>
                    <span className="text-[#a1a1aa]">{card.label}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

const REASON_ICONS = [Icon.briefcase, Icon.code, Icon.layers]

export function LandingTestimonials() {
  const { t } = useLocale()
  return (
    <section aria-label={t.reasons[0].title} className={cn(CONTAINER, 'pt-24')}>
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
        {t.reasons.map((item, index) => {
          const ReasonIcon = REASON_ICONS[index]
          return (
            <li key={item.title} data-reveal className="flex flex-col gap-5 rounded-[18px] bg-gradient-to-b from-[var(--c-raise-top)] to-[var(--c-raise-bottom)] p-[30px] shadow-[0_0_0_1px_var(--c-line),0_12px_24px_-12px_rgba(16,24,40,0.12)]">
              <span className="btn-blue anim-sheen h-10 w-10 rounded-[11px] px-0" style={{ '--sheen-delay': `${index * 0.6}s` } as React.CSSProperties}>
                <ReasonIcon className="h-[18px] w-[18px]" />
              </span>
              <div className="flex flex-col gap-2">
                <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink">{item.title}</span>
                <p className="m-0 text-[15.5px] leading-[1.55] text-muted-foreground">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const SWATCHES = ['#2563eb', '#6366f1', '#0f766e', '#16a34a', '#111111']

export function LandingEditing() {
  const { t } = useLocale()
  const ledger = t.products[0]
  return (
    <section id="system" aria-label={t.nav.links[1].label} className={cn(CONTAINER, 'grid scroll-mt-16 items-center gap-12 pt-32 lg:grid-cols-2 lg:gap-16')}>
      <div className="flex flex-col gap-7">
        <LandingHeading align="left" title={t.system.title} subtitle={t.system.subtitle} />
        <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
          {t.system.points.map((point) => (
            <li key={point} className="flex items-center gap-3 text-[16px] text-ink">
              <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[color:var(--c-tint)] text-primary">
                <Icon.check className="h-3 w-3" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal aria-hidden className="bg-dots relative min-h-[420px] overflow-hidden rounded-[26px] bg-gradient-to-br from-[var(--c-tint-soft)] to-[var(--c-sunk)] p-6 shadow-[0_0_0_1px_var(--c-line)] sm:p-9">
        <div className={cn('pointer-events-none absolute inset-0', GLOW)} />
        <div className="absolute -right-24 top-10 hidden w-[520px] overflow-hidden sm:block rounded-[16px] bg-card shadow-[0_0_0_1px_var(--c-line),0_24px_48px_-20px_rgba(16,24,40,0.25)]">
          <div className="relative aspect-[4/3]">
            <Image src={ledger.screens[1].image} alt="" fill sizes="520px" className="object-cover object-top" />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[280px] rounded-[16px] bg-card p-4 sm:mx-0 shadow-[0_0_0_1px_var(--c-line),0_16px_40px_-12px_rgba(16,24,40,0.22)]">
          <div className="flex items-center gap-2.5 border-b border-border pb-3">
            <span className="btn-blue h-7 w-7 rounded-[8px] px-0">
              <Icon.palette className="h-3.5 w-3.5" />
            </span>
            <span className="text-[15px] font-medium text-ink">{t.system.panelTitle}</span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            <span className="text-[12.5px] text-muted-foreground">{t.system.panelColor}</span>
            <div className="flex gap-2">
              {SWATCHES.map((color, index) => (
                <span key={color} className={cn('h-7 w-7 rounded-full', index === 1 && 'ring-2 ring-primary ring-offset-2 ring-offset-card')} style={{ background: color }} />
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1.5 rounded-[10px] bg-[color:var(--c-tint-soft)] p-2 shadow-[0_0_0_1px_var(--c-tint-line)]">
            <span className="text-[12.5px] text-muted-foreground">{t.system.panelRadius}</span>
            <span className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1 text-center text-[12.5px]">
              <span className="flex h-7 items-center justify-center text-muted-foreground">4px</span>
              <span className="btn-blue h-7 rounded-md">12px</span>
              <span className="flex h-7 items-center justify-center text-muted-foreground">20px</span>
            </span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            <span className="text-[12.5px] text-muted-foreground">{t.system.panelFont}</span>
            <span className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[13.5px] text-ink shadow-[0_0_0_1px_var(--c-line-2)]">
              Inter
              <Icon.chevron className="h-3.5 w-3.5 text-muted-foreground" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

interface FeatureCardProps {
  icon: (props: { className?: string }) => React.ReactNode
  title: string
  description: string
  className?: string
  children: React.ReactNode
}

const FeatureCard = ({ icon: FeatureIcon, title, description, className, children }: FeatureCardProps) => (
  <li data-reveal className={cn('card-soft flex flex-col overflow-hidden', className)}>
    <div aria-hidden className={cn('dots-soft flex min-h-[230px] flex-1 items-center justify-center overflow-hidden px-6 py-8', GLOW)}>
      {children}
    </div>
    <div className="flex items-start gap-3.5 px-6 pb-6">
      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-card text-ink shadow-[0_0_0_1px_var(--c-line-2),0_1px_2px_rgba(16,24,40,0.05)]">
        <FeatureIcon className="h-4 w-4" />
      </span>
      <div className="flex flex-col gap-1 pt-1">
        <span className="text-[17px] font-medium text-ink">{title}</span>
        <span className="text-[14.5px] leading-[1.5] text-muted-foreground">{description}</span>
      </div>
    </div>
  </li>
)

const STATUS_ROWS = [
  { width: 'w-24', badge: 'bg-[color:var(--c-green-bg)]' },
  { width: 'w-20', badge: 'bg-[color:var(--c-amber-bg)]' },
  { width: 'w-28', badge: 'bg-[color:var(--c-red-bg)]' },
]

export function LandingFeatures() {
  const { t } = useLocale()
  const [period, tables, responsive, charts, states] = t.features.items
  return (
    <section aria-label={t.features.title} className={cn(CONTAINER, 'flex flex-col gap-14 pt-36')}>
      <LandingHeading title={t.features.title} subtitle={t.features.subtitle} />
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
        <FeatureCard icon={Icon.calendar} title={period.title} description={period.text} className="md:col-span-2">
          <LandingDatePicker />
        </FeatureCard>
        <FeatureCard icon={Icon.inbox} title={tables.title} description={tables.text}>
          <div className="flex w-full max-w-[240px] flex-col gap-2">
            {STATUS_ROWS.map((row, index) => (
              <span key={index} className={cn(tile, 'anim-in flex items-center justify-between gap-2.5 px-3 py-2.5', index === 0 && 'anim-sheen sheen-blue shadow-[0_0_0_1px_var(--c-tint-line),0_6px_16px_-6px_rgba(59,130,246,0.35)]')} style={{ animationDelay: `${index * 0.3}s` }}>
                <span className={cn('block h-1.5 rounded-full bg-[color:var(--c-bar)]', row.width)} />
                <span className={cn('h-5 w-12 rounded-full', row.badge)} />
              </span>
            ))}
          </div>
        </FeatureCard>
        <FeatureCard icon={Icon.phone} title={responsive.title} description={responsive.text}>
          <div className="relative h-[180px] w-[230px]">
            <div className={cn(tile, 'absolute left-0 top-4 flex h-[130px] w-[180px] gap-2 rounded-[12px] p-2')}>
              <span className="w-8 rounded-[6px] bg-[color:var(--c-sunk-2)]" />
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="h-8 rounded-[6px] bg-[color:var(--c-tint)]" />
                <span className="h-1.5 w-3/4 rounded-full bg-[color:var(--c-line-2)]" />
                <span className="h-1.5 w-1/2 rounded-full bg-[color:var(--c-line-2)]" />
              </span>
            </div>
            <div className="anim-float anim-sheen sheen-blue absolute bottom-0 right-0 flex h-[150px] w-[78px] flex-col gap-1.5 rounded-[16px] bg-card p-2 shadow-[0_0_0_1px_var(--c-line-2),0_20px_40px_-16px_rgba(16,24,40,0.25)]">
              <span className="mx-auto block h-1 w-6 rounded-full bg-[color:var(--c-line-2)]" />
              <span className="h-8 rounded-[6px] bg-[color:var(--c-tint)]" />
              <span className="h-1.5 w-3/4 rounded-full bg-[color:var(--c-line-2)]" />
              <span className="h-1.5 w-1/2 rounded-full bg-[color:var(--c-line-2)]" />
            </div>
          </div>
        </FeatureCard>
        <FeatureCard icon={Icon.chart} title={charts.title} description={charts.text} className="md:col-span-2">
          <div className="grid w-full max-w-[480px] grid-cols-[1fr_1.6fr] gap-3">
            <div className={cn(tile, 'anim-sheen sheen-blue flex flex-col justify-between rounded-[14px] p-4')}>
              <span className="text-[12.5px] text-muted-foreground">Revenue</span>
              <span className="font-display text-[26px] font-medium tracking-[-0.03em] text-ink">8.1M</span>
              <span className="anim-ping w-fit rounded-full bg-[color:var(--c-green-bg)] px-2 py-0.5 text-[12px] font-medium text-[color:var(--c-green-fg)]">+48%</span>
            </div>
            <div className={cn(tile, 'flex items-end gap-2 rounded-[14px] p-4')}>
              {[30, 45, 38, 60, 52, 78, 92].map((height, index) => (
                <span key={index} className={cn('anim-grow flex-1 rounded-t-[4px]', index === 6 ? 'bg-primary' : 'bg-[color:var(--c-tint-strong)]')} style={{ height: `${height}px`, animationDelay: `${index * 0.18}s` }} />
              ))}
            </div>
          </div>
        </FeatureCard>
        <FeatureCard icon={Icon.layers} title={states.title} description={states.text} className="md:col-span-3">
          <div className="flex items-center gap-4">
            {['loading', 'empty', 'error'].map((state) => (
              <div key={state} className={cn('flex w-[190px] flex-col gap-3 rounded-[14px] bg-card p-4 shadow-[0_0_0_1px_var(--c-line)]', state === 'empty' ? 'anim-float -translate-y-2 shadow-[0_0_0_1px_var(--c-line),0_20px_40px_-12px_rgba(16,24,40,0.2)]' : 'hidden opacity-80 sm:flex')}>
                {state === 'loading' ? (
                  <>
                    <span className="block h-2 w-full animate-pulse rounded-full bg-[color:var(--c-bar-soft)]" />
                    <span className="block h-2 w-2/3 animate-pulse rounded-full bg-[color:var(--c-bar-soft)]" />
                    <span className="block h-2 w-4/5 animate-pulse rounded-full bg-[color:var(--c-bar-soft)]" />
                  </>
                ) : state === 'empty' ? (
                  <>
                    <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-tint)] text-primary">
                      <Icon.inbox className="h-4 w-4" />
                    </span>
                    <span className="mx-auto block h-1.5 w-24 rounded-full bg-[color:var(--c-bar)]" />
                    <span className="btn-blue anim-breathe anim-sheen mx-auto block h-6 w-16 rounded-[6px]" />
                  </>
                ) : (
                  <>
                    <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--c-red-bg)] text-[16px] font-semibold text-[color:var(--c-red-fg)]">!</span>
                    <span className="mx-auto block h-1.5 w-24 rounded-full bg-[color:var(--c-bar)]" />
                    <span className="mx-auto block h-6 w-16 rounded-[6px] shadow-[0_0_0_1px_var(--c-line-2)]" />
                  </>
                )}
              </div>
            ))}
          </div>
        </FeatureCard>
      </ul>
    </section>
  )
}

const INCLUDED_ICONS = [Icon.code, Icon.layers, Icon.palette, Icon.clipboard, Icon.file, Icon.refresh]

const IncludedArt = ({ index }: { index: number }) => {
  if (index === 0)
    return (
      <div className="anim-sheen sheen-dark w-[220px] rounded-[12px] bg-[#0f0f11] p-4 font-mono text-[12px] leading-[1.7] shadow-[0_16px_32px_-12px_rgba(16,24,40,0.4)]">
        <span className="block text-[#71717a]">$ npm run dev</span>
        <span className="anim-type block text-[#86efac]" style={{ animationDelay: '0.6s' }}>✓ Ready in 1.8s</span>
        <span className="anim-type block text-[#93c5fd]" style={{ animationDelay: '1.2s' }}>
          → localhost:3000
          <span className="anim-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#93c5fd]" />
        </span>
      </div>
    )
  if (index === 1)
    return (
      <div className="flex flex-col items-center gap-2.5">
        <span className="btn-blue anim-breathe anim-sheen h-8 w-28 rounded-[8px] text-[12.5px]">Button</span>
        <span className={cn(tile, 'flex h-8 w-40 items-center gap-2 px-2.5')}>
          <Icon.search className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="block h-1.5 w-16 rounded-full bg-[color:var(--c-line-2)]" />
        </span>
        <span className="flex gap-1.5">
          {['bg-[#bbf7d0]', 'bg-[#fed7aa]', 'bg-[#bfdbfe]'].map((color, badge) => (
            <span key={color} className={cn('anim-wave h-5 w-12 rounded-full', color)} style={{ animationDelay: `${badge * 0.4}s` }} />
          ))}
        </span>
      </div>
    )
  if (index === 2)
    return (
      <div className={cn(tile, 'anim-sheen w-[220px] rounded-[12px] p-3 font-mono text-[12px] leading-[1.8] text-ink')}>
        {[['--primary', '#2563eb'], ['--radius', '12px'], ['--font', 'Inter']].map(([token, value]) => (
          <span key={token} className="flex items-center justify-between">
            <span className="text-muted-foreground">{token}</span>
            <span className="flex items-center gap-1.5">
              {token === '--primary' ? <span className="h-3 w-3 rounded-[3px] bg-primary" /> : null}
              {value}
            </span>
          </span>
        ))}
      </div>
    )
  if (index === 3)
    return (
      <div className={cn(tile, 'anim-sheen sheen-blue flex w-[220px] flex-col gap-2 rounded-[12px] p-3')}>
        {['Rp 8.073.740', 'Rp 4.200.000', 'Rp 611.000'].map((value, row) => (
          <span key={value} className="anim-in flex items-center justify-between text-[12.5px]" style={{ animationDelay: `${row * 0.3}s` }}>
            <span className="block h-1.5 w-16 rounded-full bg-[color:var(--c-line-2)]" />
            <span className="font-medium text-ink">{value}</span>
          </span>
        ))}
      </div>
    )
  if (index === 4)
    return (
      <div className="anim-float anim-sheen relative flex h-24 w-[80px] flex-col justify-end gap-1.5 rounded-[6px] bg-[color:var(--c-tint)] p-3 shadow-[0_0_0_1px_var(--c-tint-line)]">
        <span className="absolute left-3 top-3 text-[11px] font-semibold text-primary">README</span>
        <span className="block h-1.5 w-12 rounded-full bg-primary/60" />
        <span className="block h-1.5 w-8 rounded-full bg-primary/30" />
      </div>
    )
  return (
    <div className="flex items-center gap-2.5">
      <span className={cn(tile, 'h-10 w-16 px-2 py-1.5 text-[11px] text-muted-foreground')}>v1.0</span>
      <span className="anim-march block h-[2px] w-10" />
      <span className="btn-blue anim-breathe anim-sheen h-10 w-16 rounded-[8px] text-[12px]">v1.1</span>
    </div>
  )
}

export function LandingSell() {
  const { t } = useLocale()
  return (
    <section id="included" aria-label={t.nav.links[2].label} className={cn(CONTAINER, 'flex scroll-mt-16 flex-col gap-14 pt-36')}>
      <LandingHeading title={t.included.title} subtitle={t.included.subtitle} />
      <div className="flex flex-col gap-4">
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {t.included.items.map((item, index) => {
            const ItemIcon = INCLUDED_ICONS[index]
            return (
              <li key={item.title} data-reveal className="card-soft flex flex-col gap-1 p-2">
                <div aria-hidden className={cn('dots-soft flex h-[210px] items-center justify-center overflow-hidden rounded-[16px] bg-[color:var(--c-sunk)] shadow-[0_0_0_1px_var(--c-line)]', GLOW)}>
                  <IncludedArt index={index} />
                </div>
                <div className="flex items-start gap-3.5 px-4 pb-5 pt-4">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-card text-ink shadow-[0_0_0_1px_var(--c-line-2),0_1px_2px_rgba(16,24,40,0.05)]">
                    <ItemIcon className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-[17px] font-medium text-ink">{item.title}</span>
                    <span className="text-[14.5px] leading-[1.5] text-muted-foreground">{item.text}</span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div data-reveal className="card-soft flex flex-col gap-3 rounded-[16px] p-4 sm:flex-row sm:items-center">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#7c6cff] to-[#5b46f5] text-white">
            <Icon.briefcase className="h-4 w-4" />
          </span>
          <p className="m-0 flex-1 text-[15px] font-medium text-ink">{t.included.note}</p>
          <a href="#pricing" className="btn-light h-[34px] self-start rounded-[9px] px-3.5 text-[14px] sm:self-auto">
            {t.included.noteCta}
          </a>
        </div>
      </div>
    </section>
  )
}

export function LandingPricing() {
  const { t } = useLocale()
  const { single, bundle } = t.pricing
  return (
    <section id="pricing" aria-label={t.nav.links[3].label} className={cn(CONTAINER, 'flex scroll-mt-16 flex-col gap-14 pt-36')}>
      <LandingHeading title={t.pricing.title} subtitle={t.pricing.subtitle} />
      <div className="mx-auto grid w-full max-w-[816px] gap-4 md:grid-cols-2">
        <div data-reveal className="flex flex-col rounded-[22px] bg-gradient-to-b from-[var(--c-raise-top)] to-[var(--c-sunk-2)] p-7 shadow-[0_0_0_1px_var(--c-line-2),0_20px_40px_-20px_rgba(16,24,40,0.15)]">
          <span className="text-[17px] font-medium text-ink">{single.name}</span>
          <span className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-[44px] font-medium leading-none tracking-[-0.03em] text-ink">{single.price}</span>
            <span className="text-[15px] text-muted-foreground">{single.period}</span>
          </span>
          <span className="mt-2 text-[14.5px] text-muted-foreground">{single.note}</span>
          <ul className="m-0 mb-8 mt-6 flex list-none flex-col gap-4 p-0">
            {single.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-[15px] text-nav">
                <Icon.check className="h-3.5 w-3.5 text-muted-foreground" />
                {feature}
              </li>
            ))}
          </ul>
          <a href="#templates" className="btn-light mt-auto h-10 rounded-[10px] px-4 text-[15px]">
            {single.cta}
          </a>
        </div>
        <div data-reveal className="relative flex flex-col overflow-hidden rounded-[22px] bg-card p-7 shadow-[0_0_0_1.5px_var(--c-tint-ring),0_24px_60px_-20px_rgba(59,130,246,0.45)] dark:shadow-[0_0_0_1px_var(--c-tint-line),0_24px_60px_-24px_rgba(37,99,235,0.3)]">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_100%_0%,rgba(59,130,246,0.14),transparent_70%)] dark:opacity-50" />
          <span className="relative flex items-center gap-2 text-[17px] font-medium text-ink">
            <BrandMark className="h-6 w-6" />
            {bundle.name}
          </span>
          <span className="relative mt-4 flex items-baseline gap-2">
            <span className="font-display text-[44px] font-medium leading-none tracking-[-0.03em] text-ink">{bundle.price}</span>
            <span className="text-[15px] text-muted-foreground">{bundle.period}</span>
          </span>
          <span className="relative mt-2 text-[14.5px] text-muted-foreground">{bundle.note}</span>
          <ul className="relative m-0 mt-6 flex list-none flex-col gap-3 p-0">
            {bundle.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-[15px] text-nav">
                <Icon.check className="h-3.5 w-3.5 text-primary" />
                {feature}
              </li>
            ))}
          </ul>
          <a href="#pricing" className="btn-blue anim-sheen relative mt-8 h-10 rounded-[10px] px-4 text-[15px]">
            {bundle.cta}
          </a>
          <span className="relative mt-3 text-center text-[13.5px] text-muted-foreground">{bundle.extra}</span>
        </div>
      </div>
    </section>
  )
}

export function LandingFaq() {
  const { t } = useLocale()
  return (
    <section aria-label={t.faq.title} className={cn(CONTAINER, 'grid gap-10 pt-36 lg:grid-cols-[1fr_minmax(0,629px)] lg:gap-16')}>
      <div className="flex flex-col items-start gap-6">
        <h2 className="m-0 font-display text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-section">{t.faq.title}</h2>
        <div className="flex w-full max-w-[260px] flex-col gap-3 rounded-[14px] bg-paper p-4 shadow-[0_0_0_1px_var(--c-line)]">
          <span className="text-[14.5px] font-medium text-ink">{t.faq.helpTitle}</span>
          <span className="text-[13.5px] leading-[1.5] text-muted-foreground">{t.faq.helpText}</span>
          <a href="#" className="btn-light h-9 w-fit rounded-[9px] px-3.5 text-[14px]">
            <Icon.mail className="h-4 w-4" /> {t.faq.helpCta}
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        {t.faq.items.map((faq) => (
          <details key={faq.question} data-reveal className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Icon.chevron className="h-4 w-4 shrink-0 text-nav transition-transform group-open:rotate-180" />
            </summary>
            <p className="m-0 pb-[22px] pr-10 text-[15.5px] leading-[1.6] text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function LandingClosing() {
  const { t } = useLocale()
  return (
    <section aria-label={t.closing.title} className={cn(CONTAINER, 'pb-28 pt-36')}>
      <div data-reveal className="relative flex flex-col items-center overflow-hidden rounded-[28px] bg-gradient-to-b from-[var(--c-surface)] to-[var(--c-raise-bottom)] px-5 pb-16 pt-14 text-center shadow-[0_0_0_1px_var(--c-line)]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-[radial-gradient(45%_70%_at_50%_0%,rgba(59,130,246,0.14),transparent_70%)] dark:opacity-40" />
        <BrandMark className="relative h-[52px] w-[52px] drop-shadow-[0_8px_16px_rgba(37,99,235,0.35)] dark:drop-shadow-[0_6px_14px_rgba(37,99,235,0.25)]" />
        <h2 className="relative m-0 mt-6 text-balance font-display text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-section">{t.closing.title}</h2>
        <p className="relative m-0 mt-4 text-[17px] text-muted-foreground sm:text-lead">{t.closing.subtitle}</p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#templates" className="btn-dark h-[46px] rounded-full px-6 text-[15.5px]">
            {t.closing.primary}
          </a>
          <a href="#pricing" className="btn-light h-[46px] rounded-full px-6 text-[15.5px]">
            {t.closing.secondary}
          </a>
        </div>
      </div>
    </section>
  )
}
