import Link from 'next/link'

interface Props {
  code: string
  title: string
  subtitle: string
}

export default function LandingError({ code, title, subtitle }: Props) {
  return (
    <section className="relative w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_50%_at_50%_0%,rgba(59,130,246,0.1),transparent_70%)]" />
      <div className="relative mx-auto flex max-w-page flex-col items-center px-5 pb-32 pt-24 text-center">
        <span className="flex h-8 items-center rounded-full bg-white px-3.5 text-[13.5px] font-medium text-ink shadow-[0_0_0_1px_#ececee,0_1px_2px_rgba(16,24,40,0.05)]">
          Error {code}
        </span>
        <h1 className="m-0 mt-6 max-w-[760px] text-balance font-display text-[46px] font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-hero">{title}</h1>
        <p className="m-0 mt-5 max-w-[440px] text-[17px] leading-[1.55] text-muted-foreground sm:text-lead">{subtitle}</p>
        <Link href="/" className="btn-dark mt-8 h-[42px] rounded-full px-[22px] text-[15px]">
          Back to home
        </Link>
      </div>
    </section>
  )
}
