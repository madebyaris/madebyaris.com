export function NextLiveScene() {
  const tiles = [
    [0, 0, 0, 1], [1, 0, 1, 0], [2, 0, 0, 0], [3, 0, 1, 1],
    [0, 1, 1, 1], [1, 1, 0, 0], [2, 1, 1, 0], [3, 1, 0, 1],
    [0, 2, 1, 0], [1, 2, 0, 0], [2, 2, 1, 0], [3, 2, 0, 0],
  ]
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      {tiles.map(([c, r, kind, hot], i) => {
        const last = r === 2
        return (
          <g key={i} className={last ? 'poster-move' : undefined}>
            <rect x={24 + c * 92} y={28 + r * 76} width="76" height="60" rx="10"
              fill={kind ? (hot ? '#FF8800' : '#3A57FC') : 'none'}
              stroke="white" strokeOpacity={kind ? 0 : 0.55} strokeWidth="3" strokeDasharray={kind ? undefined : '7 6'} />
            {kind === 1 && <circle cx={24 + c * 92 + 38} cy={28 + r * 76 + 30} r="9" fill="white" />}
          </g>
        )
      })}
    </svg>
  )
}
