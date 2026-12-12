import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, BookOpen, Compass } from 'lucide-react'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/page/hero'
import { CtaBand } from '@/components/page/cta-band'
import { buildPageGraph, buildPageMetadata } from '@/lib/seo'
import { contactHref } from '@/lib/contact-services'
import { blogCategoryCopy, blogCategoryPath } from '@/lib/topics'
import { getAllCategories, getPostsByCategory } from '@/lib/wordpress'
import { ArticleIndex } from '@/components/article-index'

export const revalidate = 604800 // 7 days; webhook refreshes archives on publish
export const dynamicParams = false

interface CategoryPageProps {
  params: Promise<{ docLang: string; slug: string }>
}

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories
    .filter((category) => blogCategoryCopy(category.slug))
    .map((category) => ({ docLang: 'en', slug: category.slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const copy = blogCategoryCopy(slug)
  if (!copy) return {}

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    path: blogCategoryPath(slug),
  })
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const copy = blogCategoryCopy(slug)
  if (!copy) notFound()

  const posts = await getPostsByCategory(slug)
  const path = blogCategoryPath(slug)

  const structuredData = buildPageGraph({
    path,
    name: copy.title,
    description: copy.description,
    type: 'CollectionPage',
    breadcrumbs: [
      { name: 'Blog', path: '/blog' },
      { name: copy.heading, path },
    ],
    items: posts.map((post) => ({ name: post.title.rendered, path: `/blog/${post.slug}` })),
  })

  return (
    <>
      <JsonLd data={structuredData} />

      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center flex-wrap gap-1 text-sm text-[#525660]">
          <li>
            <Link href="/" className="hover:text-[#3A57FC] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="px-1.5 text-[#9CA3AF]">/</li>
          <li>
            <Link href="/blog" className="hover:text-[#3A57FC] transition-colors">
              Blog
            </Link>
          </li>
          <li aria-hidden="true" className="px-1.5 text-[#9CA3AF]">/</li>
          <li className="font-medium text-[#0B0C0E]">{copy.heading}</li>
        </ol>
      </nav>

      <PageHero
        eyebrow={{
          icon: <BookOpen className="w-4 h-4" />,
          label: `${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`,
        }}
        title={copy.heading}
        accent={copy.accent}
      >
        <p>{copy.intro}</p>
      </PageHero>

      {copy.hubPath && (
        <Link
          href={copy.hubPath}
          className="mb-12 flex items-center gap-4 rounded-2xl border border-[#DDE4FF] bg-[#F3F5FF] p-5 hover:border-[#3A57FC] hover:shadow-[0_14px_34px_-18px_rgba(58,87,252,0.35)] transition-all group max-w-3xl mx-auto"
        >
          <span className="p-3 bg-[#3A57FC] text-white rounded-xl shrink-0">
            <Compass className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display font-bold text-[#0B0C0E]">
              Start with the {copy.heading} guide
            </span>
            <span className="block text-sm text-[#4B5563]">
              A reading order, rules you can copy, and a cost estimate.
            </span>
          </span>
          <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-[#3A57FC] group-hover:text-[#FF8800] group-hover:translate-x-0.5 transition-all" />
        </Link>
      )}

      {posts.length > 0 ? (
        <div className="mb-16">
          <ArticleIndex posts={posts} />
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-12 text-center mb-16">
          <p className="text-[#4B5563]">
            No posts here yet.{' '}
            <Link
              href="/blog"
              className="font-semibold text-[#3A57FC] underline underline-offset-4 hover:text-[#2944E0] transition-colors"
            >
              Browse the full blog
            </Link>
            .
          </p>
        </div>
      )}

      <CtaBand
        title="Rather have me do it?"
        body="Hire me to build it, or bring me in to coach your team on Cursor. I reply within 24 hours and tell you plainly whether I’m the right fit."
        primary={{ href: contactHref('nextjs'), label: 'Send me your project' }}
        secondary={{ href: '/services/vibe-code-friend', label: 'Get Cursor mentoring for your team' }}
      />
    </>
  )
}
