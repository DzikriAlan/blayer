import { useEffect, useRef } from 'react'

import { cn } from '@/shared/lib/utils'

interface Props {
  text: string
  className?: string
}

// Jangkauan tarikan kursor (px) dan kekuatannya
const RADIUS = 150
const PULL = 0.2
const MAX_SCALE = 0.045
const EASE = 0.18

// Judul hero: tiap huruf tertarik ke arah kursor, membesar sedikit, berputar dan berubah biru
export default function LandingMagneticTitle({ text, className }: Props) {
  const rootRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = (query: string) => typeof window.matchMedia === 'function' && window.matchMedia(query).matches
    // Hanya untuk perangkat dengan kursor dan tanpa preferensi kurangi gerak
    if (media('(prefers-reduced-motion: reduce)') || !media('(hover: hover)')) return

    const chars = Array.from(root.querySelectorAll<HTMLSpanElement>('.mgl-ch'))
    const state = chars.map(() => ({ x: 0, y: 0, p: 0 }))
    let pointer: { x: number; y: number } | null = null
    let frame = 0

    const tick = () => {
      let moving = false
      chars.forEach((char, index) => {
        const current = state[index]
        let target = { x: 0, y: 0, p: 0 }
        if (pointer) {
          // Posisi asli huruf = posisi sekarang dikurangi geseran yang sedang dipakai
          const rect = char.getBoundingClientRect()
          const dx = pointer.x - (rect.left + rect.width / 2 - current.x)
          const dy = pointer.y - (rect.top + rect.height * 0.6 - current.y)
          const p = Math.exp(-(dx * dx + dy * dy) / (RADIUS * RADIUS))
          target = { x: dx * PULL * p, y: dy * PULL * p, p }
        }
        current.x += (target.x - current.x) * EASE
        current.y += (target.y - current.y) * EASE
        current.p += (target.p - current.p) * EASE
        if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) + Math.abs(target.p - current.p) > 0.002) moving = true
        char.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px) rotate(${(current.x * 1.4).toFixed(2)}deg) scale(${(1 + MAX_SCALE * current.p).toFixed(4)})`
        char.style.setProperty('--mgl-p', `${(current.p * 100).toFixed(1)}%`)
      })
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onMove = (event: PointerEvent) => {
      const box = root.getBoundingClientRect()
      const near = event.clientX > box.left - RADIUS && event.clientX < box.right + RADIUS && event.clientY > box.top - RADIUS && event.clientY < box.bottom + RADIUS
      pointer = near ? { x: event.clientX, y: event.clientY } : null
      start()
    }
    const onLeave = () => {
      pointer = null
      start()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [text])

  return (
    <h1 ref={rootRef} className={cn('select-none', className)}>
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      {text.split('\n').map((line, lineIndex) => (
        // Tiap baris dipaksa baris baru di layar lebar; di ponsel boleh membungkus
        <span key={lineIndex} aria-hidden className="sm:block">
          {line.split(' ').map((word, wordIndex, words) => (
            <span key={`${word}-${wordIndex}`}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, charIndex) => (
                  <span key={charIndex} className="mgl-ch">
                    {char}
                  </span>
                ))}
              </span>
              {wordIndex < words.length - 1 ? ' ' : null}
            </span>
          ))}{' '}
        </span>
      ))}
    </h1>
  )
}
