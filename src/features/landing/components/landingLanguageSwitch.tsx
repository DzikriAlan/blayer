import { cn } from '@/shared/lib/utils'
import { LOCALES } from './landingContent'
import { useLocale } from './landingLocale'

// Tombol EN / ID kecil di header
export default function LandingLanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()
  return (
    <div role="group" aria-label={t.nav.language} className={cn('flex h-[34px] items-center rounded-[10px] bg-muted p-[3px]', className)}>
      {LOCALES.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={item === locale}
          onClick={() => setLocale(item)}
          className={cn(
            'h-full rounded-[7px] px-2.5 text-[13px] font-medium uppercase transition-colors',
            item === locale ? 'bg-card text-ink shadow-[0_0_0_1px_var(--c-line-2),0_1px_2px_rgba(16,24,40,0.06)]' : 'text-muted-foreground hover:text-ink',
          )}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
