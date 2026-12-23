import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { decodeHtmlEntities, isIndonesianSlug, stripHtml } from '@/lib/seo'
import type { Post } from '@/lib/types'

const plain = (html: string) => decodeHtmlEntities(stripHtml(html))

export function ArticleIndex({ posts, heading: Heading = 'h2' }: {
  posts: Post[]
  heading?: 'h2' | 'h3'
}) {
  return (
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {posts.map((post, index) => {
        const lead = index === 0
        const image = post._embedded?.['wp:featuredmedia']?.[0]
        const topics = post.categories.flatMap(category =>
          typeof category === 'object' && category?.name && category.slug !== 'tech' ? [category.name] : []
        )
        return (
          <article key={post.id} className={lead ? 'md:col-span-2' : 'border-t border-slate-300 pt-6'}>
            <Link href={`/blog/${post.slug}`} className={`group grid gap-5 items-center ${
              lead && image?.source_url ? 'md:grid-cols-2 md:gap-10' : ''
            }`}>
              {lead && image?.source_url && (
                <div className="relative aspect-video overflow-hidden rounded-md bg-slate-100">
                  <Image
                    src={image.source_url}
                    alt={plain(image.alt_text?.trim() || post.title.rendered)}
                    loading={Heading === 'h2' ? 'eager' : 'lazy'}
                    fill
                    sizes="(min-width: 1200px) 540px, (min-width: 768px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0 max-w-3xl">
                <p className="text-sm font-medium text-[#1A1814] mb-3">
                  {[isIndonesianSlug(post.slug) ? 'Bahasa Indonesia' : 'English', ...topics.slice(0, 2)].join(' · ')}
                </p>
                <Heading className={`flex justify-between gap-4 font-bold tracking-tight text-balance leading-tight group-hover:text-[#1A1814] [overflow-wrap:anywhere] ${
                  lead ? 'text-3xl lg:text-4xl' : 'text-2xl'
                }`}>
                  {plain(post.title.rendered)}
                  <ArrowUpRight className="size-5 mt-1.5 shrink-0" aria-hidden="true" />
                </Heading>
                <p className="mt-3 line-clamp-3 text-slate-600 [overflow-wrap:anywhere]">{plain(post.excerpt.rendered)}</p>
              </div>
            </Link>
          </article>
        )
      })}
    </div>
  )
}
