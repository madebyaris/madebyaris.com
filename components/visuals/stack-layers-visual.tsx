'use client'

import { useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'

/**
 * One-shot draw-on for the About skills header: the four stack layers
 * (01-04, matching the skill entries below) branch off a spine, then
 * settle. CSS keyframes in globals.css (.stack-visual), played once when
 * scrolled into view. The base SVG is the finished diagram, so reduced
 * motion shows the completed still. This is not a loop.
 * --d staggers each part's start.
 */
const ROWS = [
  { num: '01', y: 44, node: '#111830', bar: '#3A57FC' },
  { num: '02', y: 92, node: '#3A57FC', bar: '#111830' },
  { num: '03', y: 140, node: '#111830', bar: '#FF8800' },
  { num: '04', y: 188, node: '#3A57FC', bar: '#3A57FC' },
]

export function StackLayersVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useInView(ref, { once: true, amount: 0.4 })

  return (
    <div ref={ref} aria-hidden="true">
      <svg viewBox="0 0 420 240" className="stack-visual block h-auto w-full overflow-visible" data-visual data-playing={playing} focusable="false">
        <path className="sv-draw sv-spine" pathLength={1} d="M34 24 V208" fill="none" stroke="#3A57FC" strokeWidth={6} strokeLinecap="round" />
        {ROWS.map((row, i) => (
          <g key={row.num}>
            <path
              className="sv-draw sv-branch"
              pathLength={1}
              d={`M34 ${row.y} H100`}
              fill="none"
              stroke="#3A57FC"
              strokeWidth={5}
              strokeLinecap="round"
              style={{ '--d': `${250 + i * 180}ms` } as CSSProperties}
            />
            <g className="sv-pop" style={{ '--d': `${480 + i * 180}ms` } as CSSProperties}>
              <circle cx="34" cy={row.y} r="12" fill={row.node} />
              <text x="34" y={row.y + 4} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize={11} fontWeight={700} fill="#FFFFFF">
                {row.num}
              </text>
            </g>
            <rect
              className="sv-growx sv-slab"
              x="108"
              y={row.y - 17}
              width="270"
              height="34"
              rx="10"
              fill="#FFFFFF"
              stroke="#111830"
              strokeWidth={3}
              style={{ '--d': `${600 + i * 180}ms` } as CSSProperties}
            />
            <rect
              className="sv-growx sv-bar"
              x="126"
              y={row.y - 4}
              width="160"
              height="8"
              rx="4"
              fill={row.bar}
              style={{ '--d': `${820 + i * 180}ms` } as CSSProperties}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
