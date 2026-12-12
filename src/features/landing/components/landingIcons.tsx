// Logo dan ikon dibuat sendiri sebagai SVG supaya tidak bergantung pada aset luar.

interface IconProps {
  className?: string
}

export function BrandMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="bm-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b9bff" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#bm-g)" />
      <path d="M13 10.5v19M13 22.5c0-4 2.6-6.5 6.3-6.5 3.8 0 6.7 2.8 6.7 6.8S23.1 29.5 19.3 29.5c-3.7 0-6.3-2.7-6.3-7z" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="30.5" cy="10.5" r="2.6" fill="#fff" />
    </svg>
  )
}

export function Wordmark({ className }: IconProps) {
  return (
    <span className={className}>
      <span className="font-display text-[23px] font-semibold leading-none tracking-[-0.04em] text-ink">blayer</span>
      <span aria-hidden className="ml-[2px] inline-block h-[7px] w-[7px] translate-y-[-1px] rounded-[2px] bg-primary align-baseline" />
    </span>
  )
}

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export const Icon = {
  arrow: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M3 8h10M9 4l4 4-4 4" /></svg>
  ),
  globe: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><circle cx="8" cy="8" r="6.2" /><path d="M1.8 8h12.4M8 1.8c1.8 1.9 2.6 4 2.6 6.2S9.8 12.3 8 14.2M8 1.8C6.2 3.7 5.4 5.8 5.4 8s.8 4.3 2.6 6.2" /></svg>
  ),
  card: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="1.8" y="3.5" width="12.4" height="9" rx="1.8" /><path d="M1.8 6.5h12.4M4.5 10h2" /></svg>
  ),
  search: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><circle cx="7.2" cy="7.2" r="4.6" /><path d="M10.6 10.6 14 14" /></svg>
  ),
  check: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base} strokeWidth={2}><path d="m3.5 8.4 2.9 2.9 6.1-6.6" /></svg>
  ),
  chevron: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="m4 6 4 4 4-4" /></svg>
  ),
  calendar: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="2" y="3" width="12" height="11" rx="2" /><path d="M2 6.5h12M5.5 1.8v2.4M10.5 1.8v2.4" /></svg>
  ),
  inbox: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M2 9.5 3.8 3.5h8.4L14 9.5v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" /><path d="M2 9.5h3.5l1 1.5h3l1-1.5H14" /></svg>
  ),
  chart: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M2.5 13.5h11M4.5 11V7M8 11V4M11.5 11V8.5" /></svg>
  ),
  phone: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="4.2" y="1.8" width="7.6" height="12.4" rx="1.8" /><path d="M7 11.8h2" /></svg>
  ),
  star: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor"><path d="m8 1.6 1.9 4 4.4.5-3.3 3 .9 4.3L8 11.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z" /></svg>
  ),
  bag: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M3 5h10l-.8 8.2a1 1 0 0 1-1 .8H4.8a1 1 0 0 1-1-.8z" /><path d="M5.8 5V4a2.2 2.2 0 0 1 4.4 0v1" /></svg>
  ),
  briefcase: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="2" y="4.5" width="12" height="9" rx="1.6" /><path d="M5.5 4.5V3.2c0-.6.4-1 1-1h3c.6 0 1 .4 1 1v1.3M2 8.5h12" /></svg>
  ),
  download: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M8 2.5v8M4.8 7.5 8 10.7l3.2-3.2M2.8 13.5h10.4" /></svg>
  ),
  ticket: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M2 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1.6a1.6 1.6 0 0 0 0 2.8V11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9.4a1.6 1.6 0 0 0 0-2.8z" /><path d="M10 4v8" strokeDasharray="1.4 1.6" /></svg>
  ),
  clipboard: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="3" y="2.8" width="10" height="11.4" rx="1.6" /><path d="M6 2.8h4v1.8H6zM5.6 8h4.8M5.6 10.6h3" /></svg>
  ),
  mail: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="2" y="3.5" width="12" height="9" rx="1.6" /><path d="m2.5 4.5 5.5 4.2 5.5-4.2" /></svg>
  ),
  home: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M2.5 7 8 2.5 13.5 7v6a.8.8 0 0 1-.8.8H3.3a.8.8 0 0 1-.8-.8z" /><path d="M6.3 13.8V10h3.4v3.8" /></svg>
  ),
  file: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M4 1.8h5.2L12 4.6v9a.6.6 0 0 1-.6.6H4.6a.6.6 0 0 1-.6-.6z" /><path d="M9 1.8v3h3M6 8.2h4M6 10.8h4" /></svg>
  ),
  palette: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M8 1.8a6.2 6.2 0 1 0 0 12.4c1 0 1.4-.8 1-1.6-.5-.9 0-1.9 1.1-1.9h1.6a2.5 2.5 0 0 0 2.5-2.5C14.2 4.6 11.4 1.8 8 1.8z" /><circle cx="5" cy="7" r=".9" fill="currentColor" /><circle cx="7.6" cy="4.8" r=".9" fill="currentColor" /><circle cx="10.6" cy="5.6" r=".9" fill="currentColor" /></svg>
  ),
  gear: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><circle cx="8" cy="8" r="2.2" /><path d="M8 1.8v1.6M8 12.6v1.6M14.2 8h-1.6M3.4 8H1.8M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1M12.4 12.4l-1.1-1.1M4.7 4.7 3.6 3.6" /></svg>
  ),
  monitor: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="1.8" y="2.8" width="12.4" height="8.4" rx="1.4" /><path d="M5.5 14h5M8 11.2V14" /></svg>
  ),
  images: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="1.8" y="3.8" width="9.4" height="9.4" rx="1.6" /><path d="M4.8 1.8h7.8a1.6 1.6 0 0 1 1.6 1.6v7.8M1.8 11l2.7-2.6 2.4 2.2 1.6-1.4 2.7 2.4" /></svg>
  ),
  lock: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><rect x="3" y="7" width="10" height="7" rx="1.6" /><path d="M5.3 7V5.2a2.7 2.7 0 0 1 5.4 0V7" /></svg>
  ),
  plus: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M8 3v10M3 8h10" /></svg>
  ),
  code: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="m5.5 4.5-3.5 3.5 3.5 3.5M10.5 4.5l3.5 3.5-3.5 3.5M9 2.8 7 13.2" /></svg>
  ),
  layers: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M8 2 1.8 5.2 8 8.4l6.2-3.2zM1.8 8 8 11.2 14.2 8M1.8 10.8 8 14l6.2-3.2" /></svg>
  ),
  refresh: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className} {...base}><path d="M13.2 6.2A5.4 5.4 0 0 0 3.3 5M2.8 9.8a5.4 5.4 0 0 0 9.9 1.2M3 2.5V5h2.5M13 13.5V11h-2.5" /></svg>
  ),
  verified: ({ className }: IconProps) => (
    <svg viewBox="0 0 16 16" className={className}><circle cx="8" cy="8" r="7" fill="#3b82f6" /><path d="m5 8.2 2 2 4-4.3" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
}
