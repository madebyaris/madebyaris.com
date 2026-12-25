export function AgentBudgetScene() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <line x1="10" y1="216" x2="390" y2="216" stroke="white" strokeOpacity="0.45" strokeWidth="3" />
      {[30, 95, 160, 225, 290, 355].map((x, i) => (
        <rect key={x} x={x} y="222" width="52" height="22" rx="6" fill={i % 2 ? '#FFAC51' : 'white'} fillOpacity={i % 2 ? 1 : 0.25} />
      ))}
      <g className="poster-move">
        <circle cx="105" cy="176" r="36" fill="#FFAC51" />
        <circle cx="105" cy="176" r="36" fill="none" stroke="#0B0C0E" strokeWidth="4" />
        <circle cx="118" cy="168" r="10" fill="white" /><circle cx="122" cy="168" r="5" fill="#0B0C0E" />
        <path d="M92 196 q13 10 26 0" stroke="#0B0C0E" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="98" y="128" width="6" height="14" rx="3" fill="#0B0C0E" transform="rotate(-18 101 135)" />
      </g>
      <g>
        <rect x="302" y="96" width="12" height="120" rx="4" fill="white" />
        <rect x="330" y="96" width="12" height="120" rx="4" fill="white" />
        <rect x="294" y="88" width="56" height="12" rx="6" fill="#0B0C0E" />
        <path d="M326 88 l34 10 -34 10 z" fill="#FF8800" />
      </g>
      <rect x="196" y="92" width="34" height="34" rx="8" fill="white" fillOpacity="0.22" />
      <circle cx="213" cy="109" r="6" fill="white" />
    </svg>
  )
}
