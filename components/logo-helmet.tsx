'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import logoMark from '@/public/images/logo-helmet-3d.webp'

// 36 frames of one full turn, rendered from the 3D model in scripts/logo-helmet-3d.py.
// Frame 0 is the still logo, so the swap at the start and end is invisible.
const SPRITE = '/images/logo-helmet-spin.webp'
const FRAMES = 36
const DURATION = 1200

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

interface LogoHelmetProps {
  className?: string
  sizes: string
  priority?: boolean
}

/** The logo tile. Turns once in 3D on mouse hover or keyboard focus, of the surrounding link if there is one. */
export function LogoHelmet({ className, sizes, priority }: LogoHelmetProps) {
  const tileRef = useRef<HTMLDivElement>(null)
  const spriteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tile = tileRef.current
    const sprite = spriteRef.current
    if (!tile || !sprite) return

    const target = tile.closest('a') ?? tile
    const canHover = window.matchMedia('(hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let running = false
    let disposed = false
    let ready: Promise<void> | null = null

    // The frames load on first use, never with the page.
    const load = () => {
      ready ??= (() => {
        const img = new window.Image()
        img.src = SPRITE
        return img.decode().then(() => {
          sprite.style.backgroundImage = `url(${SPRITE})`
        })
      })()
      return ready
    }

    const spin = async () => {
      if (running || !canHover.matches || reducedMotion.matches) return
      running = true
      try {
        await load()
      } catch {
        ready = null
        running = false
        return
      }
      if (disposed) return

      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / DURATION, 0), 1)
        const frame = Math.round(ease(t) * FRAMES) % FRAMES
        sprite.style.backgroundPositionX = `${(frame / (FRAMES - 1)) * 100}%`
        sprite.style.opacity = t < 1 ? '1' : '0'
        if (t < 1) raf = requestAnimationFrame(tick)
        else running = false
      }
      raf = requestAnimationFrame(tick)
    }

    const onFocus = () => {
      if (target.matches(':focus-visible')) spin()
    }

    target.addEventListener('pointerenter', spin)
    target.addEventListener('focus', onFocus)
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      target.removeEventListener('pointerenter', spin)
      target.removeEventListener('focus', onFocus)
    }
  }, [])

  return (
    <div ref={tileRef} className={cn('relative shrink-0 overflow-hidden rounded-lg bg-[#050608]', className)}>
      <Image
        src={logoMark}
        alt="MadeByAris astronaut logo"
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
      <div
        ref={spriteRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050608] bg-no-repeat opacity-0"
        style={{ backgroundSize: `${FRAMES * 100}% 100%` }}
      />
    </div>
  )
}
