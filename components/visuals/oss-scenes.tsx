import type { ComponentType, ReactNode } from 'react'

/**
 * Decorative scene bands for the open-source cards, in the homepage poster
 * language: one flat palette background per card, a few large flat shapes,
 * no text and no logos inside the scene. One group per scene carries
 * .poster-move, so the existing poster hover motion moves it once on card
 * hover or focus. Bands are aria-hidden; the card text below carries the
 * meaning.
 */
type SceneProps = { className?: string }

function Svg({ className, children }: SceneProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {children}
    </svg>
  )
}

/** nca: one command in, three agent branches out. */
function NcaScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <rect x="30" y="24" width="14" height="112" rx="7" fill="#3A57FC" />
      <path d="M44 48 H132" stroke="#B9C6FF" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M44 80 H176" stroke="#B9C6FC" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M44 112 H132" stroke="#B9C6FF" strokeWidth="6" strokeLinecap="round" fill="none" />
      <g className="poster-move">
        <rect x="132" y="26" width="44" height="44" rx="10" fill="#FF8800" />
        <circle cx="154" cy="48" r="8" fill="#FFFFFF" />
        <rect x="190" y="43" width="70" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="176" y="58" width="44" height="44" rx="10" fill="#FFFFFF" />
        <circle cx="198" cy="80" r="8" fill="#111830" />
        <rect x="234" y="75" width="92" height="10" rx="5" fill="#B9C6FF" />
        <rect x="132" y="90" width="44" height="44" rx="10" fill="#FFFFFF" />
        <circle cx="154" cy="112" r="8" fill="#FF8800" />
        <rect x="190" y="107" width="56" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.7" />
      </g>
    </Svg>
  )
}

/** Spec Kit: stacked specs becoming a checked plan. */
function SpecKitScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <rect x="128" y="14" width="170" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.65" stroke="#111830" strokeWidth="3" transform="rotate(-4 213 69)" />
      <rect x="104" y="28" width="170" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" stroke="#111830" strokeWidth="3" transform="rotate(2 189 83)" />
      <g className="poster-move">
        <rect x="80" y="42" width="170" height="110" rx="10" fill="#FFFFFF" stroke="#111830" strokeWidth="3" />
        <rect x="98" y="62" width="110" height="10" rx="5" fill="#111830" />
        <rect x="98" y="82" width="134" height="9" rx="4.5" fill="#3A57FC" />
        <rect x="98" y="100" width="88" height="9" rx="4.5" fill="#111830" fillOpacity="0.35" />
        <rect x="98" y="117" width="118" height="9" rx="4.5" fill="#111830" fillOpacity="0.35" />
        <circle cx="252" cy="134" r="20" fill="#FF8800" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M243 135 l6 6 l11 -12" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  )
}

/** RankMySEO Agent Skills: ranked rows under a magnifier. */
function RankSkillsScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <rect x="36" y="30" width="150" height="24" rx="8" fill="#111830" />
      <rect x="52" y="38" width="84" height="8" rx="4" fill="#FFFFFF" />
      <rect x="36" y="66" width="196" height="24" rx="8" fill="#FFFFFF" />
      <rect x="52" y="74" width="110" height="8" rx="4" fill="#111830" />
      <rect x="36" y="102" width="238" height="24" rx="8" fill="#111830" />
      <rect x="52" y="110" width="140" height="8" rx="4" fill="#FFFFFF" />
      <g className="poster-move">
        <circle cx="318" cy="60" r="30" fill="none" stroke="#111830" strokeWidth="10" />
        <line x1="339" y1="81" x2="362" y2="104" stroke="#111830" strokeWidth="11" strokeLinecap="round" />
        <circle cx="308" cy="50" r="7" fill="#FFFFFF" fillOpacity="0.85" />
      </g>
    </Svg>
  )
}

/** Chaca Scanner: target reticle with scan squares. */
function ChacaScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <path d="M190 10 V24" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <path d="M190 140 V154" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <path d="M118 82 H132" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <path d="M248 82 H262" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <g className="poster-move">
        <circle cx="190" cy="82" r="54" fill="none" stroke="#FFFFFF" strokeWidth="6" />
        <circle cx="190" cy="82" r="34" fill="none" stroke="#B9C6FF" strokeWidth="6" />
        <circle cx="190" cy="82" r="10" fill="#FF8800" />
      </g>
      <rect x="290" y="38" width="38" height="38" rx="9" fill="#FF8800" />
      <circle cx="309" cy="57" r="7" fill="#FFFFFF" />
      <rect x="280" y="98" width="46" height="38" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="7 6" />
      <rect x="334" y="98" width="46" height="38" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="7 6" />
    </Svg>
  )
}

/** Agent Orchestration: hub with four workers around shared memory. */
function AgentOrchestrationScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <g className="poster-move">
        <path d="M200 80 L72 36" stroke="#B9C6FF" strokeWidth="5" strokeLinecap="round" />
        <path d="M200 80 L328 36" stroke="#B9C6FF" strokeWidth="5" strokeLinecap="round" />
        <path d="M200 80 L72 124" stroke="#B9C6FF" strokeWidth="5" strokeLinecap="round" />
        <path d="M200 80 L328 124" stroke="#B9C6FF" strokeWidth="5" strokeLinecap="round" />
        <rect x="53" y="17" width="38" height="38" rx="10" fill="#3A57FC" />
        <circle cx="72" cy="36" r="7" fill="#FFFFFF" />
        <rect x="309" y="17" width="38" height="38" rx="10" fill="#FFFFFF" />
        <circle cx="328" cy="36" r="7" fill="#111830" />
        <rect x="53" y="105" width="38" height="38" rx="10" fill="#3A57FC" />
        <circle cx="72" cy="124" r="7" fill="#FFFFFF" />
        <rect x="309" y="105" width="38" height="38" rx="10" fill="#FFFFFF" />
        <circle cx="328" cy="124" r="7" fill="#3A57FC" />
      </g>
      <circle cx="200" cy="80" r="25" fill="#FF8800" />
      <circle cx="200" cy="80" r="9" fill="#FFFFFF" />
    </Svg>
  )
}

/** RankMySEO: rising rank bars with an up arrow. */
function RankMySeoScene({ className }: SceneProps) {
  return (
    <Svg className={className}>
      <g className="poster-move">
        <rect x="64" y="96" width="48" height="40" rx="8" fill="#111830" />
        <rect x="136" y="72" width="48" height="64" rx="8" fill="#3A57FC" />
        <rect x="208" y="44" width="48" height="92" rx="8" fill="#FF8800" />
        <rect x="280" y="16" width="48" height="120" rx="8" fill="#FFFFFF" stroke="#111830" strokeWidth="3" />
        <path d="M64 80 L160 56 L256 32" fill="none" stroke="#111830" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M232 26 L258 28 L254 54" fill="none" stroke="#111830" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="48" y="138" width="304" height="8" rx="4" fill="#111830" fillOpacity="0.85" />
    </Svg>
  )
}

const SCENES: Record<string, ComponentType<SceneProps>> = {
  'native-cli-ai': NcaScene,
  'spec-kit-command-cursor': SpecKitScene,
  skills: RankSkillsScene,
  'chaca-scanner': ChacaScene,
  'agent-orchestration': AgentOrchestrationScene,
  rankmyseo: RankMySeoScene,
}

/** Flat band background per repo. Neighbouring cards never share one. */
export const OSS_BAND: Record<string, string> = {
  'native-cli-ai': 'bg-[#111830]',
  'spec-kit-command-cursor': 'bg-[#E1E9FF]',
  skills: 'bg-[#FF8800]',
  'chaca-scanner': 'bg-[#3A57FC]',
  'agent-orchestration': 'bg-[#111830]',
  rankmyseo: 'bg-[#B9C6FF]',
}

export function OssScene({ repo, className }: { repo: string; className?: string }) {
  const Scene = SCENES[repo] ?? NcaScene
  return <Scene className={className} />
}
