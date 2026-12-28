export function AgentBudgetScene() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <line x1="95" y1="84" x2="95" y2="62" stroke="#111830" strokeWidth="8" strokeLinecap="round" />
      <circle cx="95" cy="54" r="9" fill="#FF8800" />
      <rect x="22" y="118" width="14" height="36" rx="7" fill="#FFAC51" />
      <rect x="154" y="118" width="14" height="36" rx="7" fill="#FFAC51" />
      <rect x="36" y="84" width="118" height="98" rx="26" fill="#111830" />
      <rect x="58" y="110" width="74" height="26" rx="13" fill="#FFFFFF" />
      <circle cx="118" cy="123" r="6" fill="#FF8800" />
      <rect x="86" y="150" width="18" height="7" rx="3.5" fill="#3A57FC" />
      <g className="poster-move">
        {([[184, 118], [214, 144], [242, 168]] as const).map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r="13" fill="#FFAC51" stroke="#111830" strokeWidth="3" />
            <circle cx={cx} cy={cy} r="4" fill="#111830" />
          </g>
        ))}
      </g>
      <rect x="36" y="196" width="328" height="34" rx="17" fill="#FFFFFF" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3" />
      {[48, 98, 148, 198].map((x, i) => (
        <rect key={x} x={x} y="204" width="42" height="18" rx="9" fill={i % 2 ? '#FFFFFF' : '#FFAC51'} />
      ))}
      <rect x="264" y="176" width="26" height="72" rx="9" fill="#FF8800" />
      <line x1="277" y1="176" x2="277" y2="138" stroke="#111830" strokeWidth="7" strokeLinecap="round" />
      <path d="M277 138 L311 148 L277 158 Z" fill="#111830" />
      <rect x="24" y="242" width="352" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.35" />
    </svg>
  )
}
