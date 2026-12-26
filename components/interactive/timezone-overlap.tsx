'use client'

import { useEffect, useState } from 'react'

const DESK_START = 9
const DESK_END = 17
const OVERLAP_START = 14

function formatInZone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(date)
  } catch {
    return '--:--'
  }
}

function jakartaHour(date: Date): number {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    }).formatToParts(date)
    return Number(parts.find((p) => p.type === 'hour')?.value ?? 12) % 24
  } catch {
    return 12
  }
}

/** Weekday in Jakarta, 0 (Sunday) to 6 (Saturday). Desk hours run Monday to Saturday. */
function jakartaWeekday(date: Date): number {
  try {
    const part = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      timeZone: 'Asia/Jakarta',
    }).format(date)
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(part)
  } catch {
    return 1
  }
}

export function TimezoneOverlap({
  theme = 'light',
}: {
  compact?: boolean
  theme?: 'dark' | 'light'
}) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setNow(new Date()))
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(timer)
    }
  }, [])

  const isDark = theme === 'dark'
  const hour = now ? jakartaHour(now) : null
  const weekday = now ? jakartaWeekday(now) : null
  const atDesk =
    hour !== null &&
    weekday !== null &&
    weekday >= 1 &&
    weekday <= 6 &&
    hour >= DESK_START &&
    hour < DESK_END
  const localZone = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : null

  return (
    <div
      className={
        isDark
          ? 'rounded-lg border border-white/12 bg-white/[0.04] p-6 text-white md:p-7'
          : 'rounded-lg border border-[#E5E7EB] bg-white p-6 text-[#0B0C0E] md:p-7'
      }
    >
      <h3 className="font-display text-xl font-bold tracking-tight">When we can talk</h3>
      <p className={`mt-1.5 text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-[#4B5563]'}`}>
        I work from Sidoarjo, Indonesia (UTC+7), 09:00 to 17:00 WIB. The shared window with
        European teams is 14:00 to 17:00 WIB, which is 08:00 to 11:00 CET in winter and 09:00 to
        12:00 CEST in summer.
      </p>

      <div
        aria-hidden="true"
        className="mt-5 grid gap-1"
        style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}
      >
        {Array.from({ length: 24 }).map((_, hr) => {
          const inOverlap = hr >= OVERLAP_START && hr < DESK_END
          const atWork = hr >= DESK_START && hr < DESK_END
          const isNow = hour === hr
          return (
            <span
              key={hr}
              className={`h-2.5 rounded-[2px] ${
                isNow
                  ? isDark
                    ? 'bg-white'
                    : 'bg-[#0B0C0E]'
                  : inOverlap
                    ? 'bg-[#FF8800]'
                    : atWork
                      ? isDark
                        ? 'bg-[#3A57FC]'
                        : 'bg-[#3A57FC]/50'
                      : isDark
                        ? 'bg-white/10'
                        : 'bg-[#F1F5F9]'
              }`}
            />
          )
        })}
      </div>
      <div
        className={`mt-2 flex justify-between font-mono text-[11px] ${
          isDark ? 'text-zinc-400' : 'text-[#6B7280]'
        }`}
      >
        <span>00:00</span>
        <span>09:00 to 17:00 WIB</span>
        <span>23:00</span>
      </div>

      <p className={`mt-4 text-sm leading-relaxed ${isDark ? 'text-zinc-200' : 'text-[#1F2937]'}`}>
        {now
          ? `Your local time is ${formatInZone(now, localZone ?? 'UTC')}${localZone ? ` (${localZone.replace('_', ' ')})` : ''}. `
          : ''}
        {now
          ? atDesk
            ? 'I am at my desk now.'
            : 'I am offline now. I reply within 24 hours.'
          : 'I reply within 24 hours.'}
      </p>
    </div>
  )
}
