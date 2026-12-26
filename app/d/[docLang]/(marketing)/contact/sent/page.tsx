import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page/hero'
import { buildPageMetadata } from '@/lib/seo'

// Views of this page are the count of successful contact form submissions.
export const metadata: Metadata = buildPageMetadata({
  title: 'Message received',
  description: 'Your message reached Aris Setiawan. Expect a reply within 24 hours with questions or next steps.',
  path: '/contact/sent',
  noIndex: true,
})

export default function ContactSentPage() {
  return (
    <PageHero
      title="Got it. Your message is with me."
      actions={
        <>
          <Link
            href="/projects"
            className="btn-primary inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold"
          >
            <span>See client sites and code</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/blog"
            className="btn-secondary inline-flex items-center rounded-md border px-6 py-3.5 text-sm font-bold"
          >
            <span>Read the blog</span>
          </Link>
        </>
      }
    >
      <p>I&apos;ll reply within 24 hours with questions or next steps.</p>
    </PageHero>
  )
}
