import type { ReactNode } from 'react'

/** Exploded view of a service: interface, logic and data. */
export function StackDrawing({ icon }: { icon: ReactNode }) {
  return (
    <div aria-hidden="true" className="relative hidden lg:block select-none">
      <svg viewBox="0 0 400 380" fill="none" className="w-full">
        <g stroke="white" strokeOpacity=".23">
          {[-120, -60, 0, 60, 120].map(offset => (
            <path key={offset} transform={`translate(0 ${offset})`} d="M4 89 396 291M4 291 396 89" />
          ))}
          <path strokeDasharray="4 4" d="M40 116V270M200 6V374M360 116V270" />
        </g>
        <g strokeLinejoin="round" strokeWidth="1.5">
          {[154, 77, 0].map((offset, i) => (
            <g key={offset} transform={`translate(0 ${offset})`} stroke="#C8D8FF">
              <path d="M40 110v13l160 82 160-82v-13" fill="#102487" />
              <path d="M40 110 200 28 360 110 200 192Z" fill={['#2039B6', '#FF973A', '#F8FAFF'][i]} />
              <path d="M200 192v13" />
              <path d="M56 124l22 11m6 3 6 3" stroke="#FEB668" strokeWidth="3" />
              <path d="M313 141l32-17" strokeDasharray="2 3" strokeWidth="4" />
            </g>
          ))}
        </g>
        <g stroke="#3755EC" opacity=".5">
          <path d="M65 110 200 41 335 110 200 179Z" strokeDasharray="3 4" />
          <circle cx="200" cy="110" r="76" transform="translate(0 55) scale(1 .5)" />
        </g>
        <g fill="#FFD28D">
          <circle cx="40" cy="187" r="5" />
          <circle cx="360" cy="187" r="5" />
          <circle cx="200" cy="351" r="5" />
        </g>
      </svg>
      <span className="absolute top-[29%] left-1/2 -translate-1/2 rotate-x-55 -rotate-z-45 text-[#2944E0] [&_svg]:size-24! [&_svg]:text-current!">
        {icon}
      </span>
    </div>
  )
}
