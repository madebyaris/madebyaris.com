import type { VisualLocale } from './artifact-frame'
import { PosterCard } from './poster-card'
import { AgentBudgetScene } from './posters/agent-budget'
import { SketchProductScene } from './posters/sketch-product'
import { NextLiveScene } from './posters/next-live'
import { WordPressPublishScene } from './posters/wordpress-publish'
import { SeoStackScene } from './posters/seo-stack'
import { CursorRulesScene } from './posters/cursor-rules'

export type PosterId = 'agent' | 'product' | 'nextjs' | 'wordpress' | 'seo' | 'cursor'

const posters: Record<PosterId, {
  href: string; bg: string; muted: string
  service: Record<VisualLocale, string>
  headline: Record<VisualLocale, [string, string]>
  Scene: () => React.JSX.Element
}> = {
  agent: { href: '/ai-implementation', bg: 'bg-[#3A57FC] text-white', muted: 'text-[#EBEEFF]', Scene: AgentBudgetScene,
    service: { en: 'AI agents', id: 'Agen AI' }, headline: { en: ['An agent that stops', 'at its budget.'], id: ['Agen AI yang berhenti', 'di batas biayanya.'] } },
  product: { href: '/product-engineering', bg: 'bg-[#FF8800] text-[#0B0C0E]', muted: 'text-[#482B0A]', Scene: SketchProductScene,
    service: { en: 'Product engineering', id: 'Pengembangan produk' }, headline: { en: ['From sketch', 'to working product.'], id: ['Dari sketsa', 'menjadi produk yang jalan.'] } },
  nextjs: { href: '/services/nextjs-development', bg: 'bg-[#111830] text-white', muted: 'text-[#C4C5CB]', Scene: NextLiveScene,
    service: { en: 'Next.js', id: 'Next.js' }, headline: { en: ['Push a commit.', 'See it live.'], id: ['Commit masuk.', 'Situs langsung live.'] } },
  wordpress: { href: '/services/wordpress', bg: 'bg-[#E1E9FF] text-[#0B0C0E]', muted: 'text-[#40434A]', Scene: WordPressPublishScene,
    service: { en: 'WordPress', id: 'WordPress' }, headline: { en: ['Your team writes.', 'The site keeps up.'], id: ['Tim Anda menulis.', 'Situs mengikutinya.'] } },
  seo: { href: '/services/seo', bg: 'bg-[#FFAC51] text-[#0B0C0E]', muted: 'text-[#48341F]', Scene: SeoStackScene,
    service: { en: 'Technical SEO', id: 'SEO teknis' }, headline: { en: ['Help Google find', 'the right page.'], id: ['Bantu Google menemukan', 'halaman yang tepat.'] } },
  cursor: { href: '/services/vibe-code-friend', bg: 'bg-[#2944E0] text-white', muted: 'text-[#CAD0F7]', Scene: CursorRulesScene,
    service: { en: 'Cursor workflows', id: 'Alur kerja Cursor' }, headline: { en: ['Teach your editor', 'your rules.'], id: ['Ajari editor Anda', 'aturan tim Anda.'] } },
}

export function ServicePosters({ ids, locale = 'en' }: { ids: PosterId[]; locale?: VisualLocale }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {ids.map((id) => {
        const p = posters[id]
        const [a, b] = p.headline[locale]
        return (
          <PosterCard key={id} href={p.href} service={p.service[locale]} className={p.bg}
            headline={<>{a} <span className={p.muted}>{b}</span></>}>
            <p.Scene />
          </PosterCard>
        )
      })}
    </div>
  )
}
