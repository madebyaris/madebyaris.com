export function WordPressPublishScene() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <path d="M150 110 C 210 40, 250 60, 292 96" stroke="#3A57FC" strokeWidth="3" strokeDasharray="2 9" fill="none" strokeLinecap="round" />
      <path d="M140 160 C 200 210, 250 190, 290 150" stroke="#FF8800" strokeWidth="3" strokeDasharray="2 9" fill="none" strokeLinecap="round" />
      <g>
        <circle cx="82" cy="140" r="58" fill="#3A57FC" />
        <circle cx="104" cy="116" r="34" fill="#FFAC51" />
        <circle cx="82" cy="140" r="58" fill="none" stroke="#0B0C0E" strokeWidth="3" />
      </g>
      <g className="poster-move">
        <rect x="196" y="86" width="34" height="34" rx="8" fill="#FF8800" stroke="#0B0C0E" strokeWidth="3" />
        <rect x="220" y="150" width="28" height="28" rx="7" fill="#3A57FC" />
      </g>
      <g fill="none" stroke="#FF8800" strokeWidth="5">
        <ellipse cx="328" cy="118" rx="16" ry="46" transform="rotate(0 328 118)" />
        <ellipse cx="328" cy="118" rx="16" ry="46" transform="rotate(90 328 118)" />
        <ellipse cx="328" cy="118" rx="16" ry="46" transform="rotate(45 328 118)" />
        <ellipse cx="328" cy="118" rx="16" ry="46" transform="rotate(-45 328 118)" />
        <circle cx="328" cy="118" r="7" fill="#0B0C0E" stroke="none" />
      </g>
      <g fill="#0B0C0E">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={268 + col * 18}
              cy={196 + row * 14}
              r={2 + ((row + col) % 3)}
              fillOpacity={0.25 + ((row + col) % 3) * 0.25}
            />
          )),
        )}
      </g>
    </svg>
  )
}
