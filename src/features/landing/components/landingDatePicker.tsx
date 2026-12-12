import { cn } from '@/shared/lib/utils'
import { Icon } from './landingIcons'
import { useLocale } from './landingLocale'

// Desember 2026 dimulai hari Selasa (minggu dimulai Senin)
const LEAD = 1
const DAYS = 31
const RANGE: [number, number] = [9, 21]
const TODAY = 12

// Ilustrasi pemilih periode seperti di template keuangan saat terbuka: bar pemicu + kalender rentang
export default function LandingDatePicker() {
  const { t } = useLocale()
  const picker = t.features.picker
  const cells = [...Array.from({ length: LEAD }, () => 0), ...Array.from({ length: DAYS }, (_, index) => index + 1)]

  return (
    <div className="flex w-full max-w-[300px] flex-col items-center gap-2">
      {/* Bar pemicu */}
      <div className="flex h-9 w-full items-center rounded-[10px] bg-card text-[12.5px] shadow-[0_0_0_1px_var(--c-line-2),0_1px_2px_rgba(16,24,40,0.05)]">
        <span className="flex h-full w-8 items-center justify-center border-r border-[color:var(--c-line-3)] text-muted-foreground">
          <Icon.chevron className="h-3 w-3 rotate-90" />
        </span>
        <span className="flex flex-1 items-center gap-1.5 bg-[color:var(--c-tint-soft)] px-2.5 py-2">
          <Icon.calendar className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-semibold text-ink">{picker.month}</span>
          <span className="ml-auto text-muted-foreground">{picker.mode}</span>
        </span>
        <span className="flex h-full w-8 items-center justify-center border-l border-[color:var(--c-line-3)] text-[color:var(--c-bar)]">
          <Icon.chevron className="h-3 w-3 -rotate-90" />
        </span>
      </div>

      {/* Popover kalender */}
      <div className="anim-float w-full rounded-[14px] bg-card p-3 shadow-[0_0_0_1px_var(--c-line),0_18px_40px_-16px_rgba(16,24,40,0.28)]">
        <div className="flex items-center justify-between px-1 pb-2">
          <Icon.chevron className="h-3 w-3 rotate-90 text-muted-foreground" />
          <span className="text-[12.5px] font-semibold text-ink">{picker.month}</span>
          <Icon.chevron className="h-3 w-3 -rotate-90 text-muted-foreground" />
        </div>
        <div className="grid grid-cols-7 text-center text-[10.5px] text-muted-foreground">
          {picker.weekdays.map((day, index) => (
            <span key={index} className="pb-1">
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[11px]">
          {cells.map((day, index) => {
            if (!day) return <span key={index} />
            const isEdge = day === RANGE[0] || day === RANGE[1]
            const inRange = day > RANGE[0] && day < RANGE[1]
            const column = index % 7
            return (
              <span
                key={index}
                className={cn(
                  'relative flex h-7 items-center justify-center',
                  inRange && 'anim-wave bg-[color:var(--c-tint)] text-primary',
                  inRange && column === 0 && 'rounded-l-[8px]',
                  inRange && column === 6 && 'rounded-r-[8px]',
                  day === RANGE[0] && column !== 6 && 'bg-gradient-to-r from-transparent from-50% to-[var(--c-tint)] to-50%',
                  day === RANGE[1] && column !== 0 && 'bg-gradient-to-l from-transparent from-50% to-[var(--c-tint)] to-50%',
                  !inRange && !isEdge && 'text-nav',
                )}
                style={inRange ? { animationDelay: `${(day - RANGE[0]) * 0.1}s` } : undefined}
              >
                {isEdge ? (
                  <span className="btn-blue anim-breathe anim-sheen h-7 w-7 rounded-[8px] px-0 text-[11px] font-semibold">{day}</span>
                ) : (
                  <span className={cn(day === TODAY && 'font-semibold underline decoration-2 underline-offset-[3px]')}>{day}</span>
                )}
              </span>
            )
          })}
        </div>
        <div className="mt-2.5 flex items-center justify-end gap-1.5 border-t border-[color:var(--c-line-3)] pt-2.5">
          <span className="rounded-[7px] px-2.5 py-1 text-[11.5px] text-ink shadow-[0_0_0_1px_var(--c-line-2)]">{picker.cancel}</span>
          <span className="btn-blue anim-sheen rounded-[7px] px-2.5 py-1 text-[11.5px]">{picker.apply}</span>
        </div>
      </div>
    </div>
  )
}
