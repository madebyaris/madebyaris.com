import { Suspense } from 'react'
import Link from 'next/link'
import { PageHero } from '@/components/page/hero'
import { BlogContent } from '@/components/blog-content'
import { CtaBand } from '@/components/page/cta-band'
import { JsonLd } from '@/components/seo/json-ld'
import { contactHref } from '@/lib/contact-services'
import { buildPageGraph } from '@/lib/seo'
import { blogCategories, blogCategoryPath } from '@/lib/topics'
import type { ProcessedPost } from '@/lib/wordpress'
import {
  BLOG_DESCRIPTION,
  getBlogCanonicalPath,
  getBlogTitle,
} from '@/lib/blog-listing'

interface BlogListingViewProps {
  posts: ProcessedPost[]
  currentPage: number
  totalPages: number
}

export function BlogListingView({ posts, currentPage, totalPages }: BlogListingViewProps) {
  const structuredData = buildPageGraph({
    path: getBlogCanonicalPath(currentPage),
    name: getBlogTitle(currentPage),
    description: BLOG_DESCRIPTION,
    type: 'CollectionPage',
    breadcrumbs: [{ name: 'Blog', path: '/blog' }],
    items: posts.map((post) => ({ name: post.title.rendered, path: `/blog/${post.slug}` })),
  })

  return (
    <>
      <JsonLd data={structuredData} />

      <PageHero
        variant="cobalt"
        title="AI engineering, Cursor and full-stack guides"
        visual={
          <nav aria-label="Blog topics" className="flex flex-wrap gap-x-6 gap-y-3 text-lg font-medium underline underline-offset-4">
            <Link href="/guides/cursor">Cursor guide</Link>
            {blogCategories.map(category => (
              <Link key={category.slug} href={blogCategoryPath(category.slug)}>
                {category.slug === 'ai' ? 'AI' : category.heading}
              </Link>
            ))}
          </nav>
        }
      >
        I write about adding AI features to existing apps, reviewing code with Cursor,
        and running Next.js and WordPress sites. Read in English or Indonesian.
      </PageHero>

      <section className="w-full bg-white pt-8 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[360px] animate-pulse rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC]"
                  />
                ))}
              </div>
            }
          >
            <BlogContent initialPosts={posts} currentPage={currentPage} totalPages={totalPages} />
          </Suspense>
        </div>
      </section>

      {/* Full-bleed Slate Band + Electric Cobalt CTA */}
      <section className="w-full bg-[#F8FAFC] border-t border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <CtaBand
            className="mb-0"
            title="Rather have me do it?"
            body="Hire me to build it, or bring me in to coach your team on Cursor. I reply within 24 hours and tell you plainly whether I'm the right fit."
            primary={{ href: contactHref('ai-implementation'), label: 'Send me your project' }}
            secondary={{ href: '/services/vibe-code-friend', label: 'Get Cursor mentoring for your team' }}
          />
        </div>
      </section>
    </>
  )
}
