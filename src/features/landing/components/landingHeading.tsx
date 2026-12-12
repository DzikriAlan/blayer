import { cn } from '@/shared/lib/utils'

interface Props {
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  className?: string
  children?: React.ReactNode
}

// Judul bagian: General Sans 48px medium, subjudul Inter 19px abu
export default function LandingHeading({ title, subtitle, align = 'center', tone = 'light', className, children }: Props) {
  return (
    <div data-reveal className={cn('flex flex-col gap-4', align === 'center' ? 'items-center text-center' : 'items-start text-left', className)}>
      <h2 className={cn('m-0 text-balance font-display text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-section', tone === 'dark' ? 'text-[#fafafa]' : 'text-ink')}>{title}</h2>
      {subtitle ? (
        <p className={cn('m-0 max-w-[620px] text-pretty text-[17px] leading-[1.55] sm:text-lead', tone === 'dark' ? 'text-[#a1a1aa]' : 'text-muted-foreground')}>{subtitle}</p>
      ) : null}
      {children}
    </div>
  )
}
