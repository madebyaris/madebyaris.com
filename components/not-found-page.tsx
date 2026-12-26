import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, FileQuestion } from 'lucide-react'
import eyesHalftone from '@/public/halftone/eyes.webp'
import { getPosts, type ProcessedPost } from '@/lib/wordpress'
import { NotFoundRunnerMount } from '@/components/not-found-runner-mount'

const MAIN_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export function NotFoundPageContent({
  recentPosts,
  runner = 'interactive',
}: {
  recentPosts: ProcessedPost[]
  /** Segment not-found: sync placeholder only so the 404 response does not stream before notFound(). */
  runner?: 'interactive' | 'placeholder'
}) {
  return (
    <div className="py-10 md:py-16 max-w-3xl mx-auto">
      <div className="flex items-start gap-4 mb-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] border border-[#DDE4FF] text-[#3A57FC]">
          <FileQuestion className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#3A57FC] mb-1">404</p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight">
            This page is not here
          </h1>
          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            The link may be outdated or the URL might be mistyped. Try one of the main sections below,
            or read a recent post from the blog.
          </p>
        </div>
      </div>

      <div data-visual className="mb-10 overflow-hidden rounded-lg bg-[#FFF8EE]">
        <Image
          src={eyesHalftone}
          alt=""
          width={960}
          height={600}
          sizes="(min-width: 768px) 768px, 100vw"
          className="h-44 w-full object-cover object-[50%_38%] sm:h-52"
        />
      </div>

      <nav aria-label="Main sections" className="mb-10">
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {MAIN_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-medium text-[#0B0C0E] hover:border-[#3A57FC] hover:text-[#3A57FC] transition-colors"
              >
                {label}
                <ArrowRight className="h-4 w-4 text-[#6B7280]" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {recentPosts.length > 0 && (
        <section aria-labelledby="recent-posts-heading" className="mb-10">
          <h2 id="recent-posts-heading" className="font-display text-lg font-bold text-[#0B0C0E] mb-4">
            Recent from the blog
          </h2>
          <ul className="space-y-3">
            {recentPosts.map((post) => (
              <li key={post.id}>
                <a
                  href={`/blog/${post.slug}`}
                  className="block rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 hover:border-[#3A57FC] transition-colors group"
                >
                  <span
                    className="font-medium text-[#0B0C0E] group-hover:text-[#3A57FC] line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                  />
                  <span className="mt-1 block text-xs text-[#6B7280]">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#3A57FC] hover:text-[#2944E0]"
          >
            View all posts
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      )}

      <section aria-labelledby="not-found-runner-heading" className="mb-10">
        <h2 id="not-found-runner-heading" className="text-sm font-medium text-zinc-900 mb-3">
          While you are here
        </h2>
        <div className="min-h-[188px] w-full max-w-xl mx-auto">
          {runner === 'interactive' ? <NotFoundRunnerMount /> : <NotFoundRunnerPlaceholder />}
        </div>
      </section>
    </div>
  )
}

export function NotFoundRunnerPlaceholder() {
  return (
    <div
      className="w-full max-w-xl mx-auto rounded-xl border border-zinc-200 bg-zinc-50 shadow-sm"
      style={{ height: 152 }}
      aria-hidden
    />
  )
}

export async function NotFoundPage() {
  let recentPosts: ProcessedPost[] = []
  try {
    recentPosts = await getPosts({ per_page: 3 })
  } catch {
    recentPosts = []
  }

  return <NotFoundPageContent recentPosts={recentPosts} runner="interactive" />
}
