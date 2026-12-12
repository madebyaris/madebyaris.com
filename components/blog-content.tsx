'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, Globe, Filter } from 'lucide-react'
import type { Post, Category } from '@/lib/types'
import { isIndonesianSlug } from '@/lib/seo'
import { BlogPagination } from '@/components/blog-pagination'
import { ArticleIndex } from '@/components/article-index'

interface BlogContentProps {
  initialPosts: Post[]
  currentPage: number
  totalPages: number
}

type LanguageFilter = 'all' | 'en' | 'id'
type CategoryFilter = 'all' | 'nextjs' | 'cursor' | 'ai' | 'wordpress'

export function BlogContent({ initialPosts, currentPage, totalPages }: BlogContentProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLang, setSelectedLang] = useState<LanguageFilter>('all')
  const [selectedCat, setSelectedCat] = useState<CategoryFilter>('all')

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const isIndo = isIndonesianSlug(post.slug)
      if (selectedLang === 'en' && isIndo) return false
      if (selectedLang === 'id' && !isIndo) return false

      if (selectedCat !== 'all') {
        const catSlugs = Array.isArray(post.categories)
          ? (post.categories as unknown as Category[]).map((c) =>
              typeof c === 'object' && c?.slug ? c.slug.toLowerCase() : String(c).toLowerCase()
            )
          : []
        if (!catSlugs.includes(selectedCat)) return false
      }

      if (searchQuery.trim()) {
        const searchLower = searchQuery.toLowerCase()
        const matchTitle = post.title.rendered.toLowerCase().includes(searchLower)
        const matchExcerpt = post.excerpt.rendered.toLowerCase().includes(searchLower)
        if (!matchTitle && !matchExcerpt) return false
      }

      return true
    })
  }, [searchQuery, selectedLang, selectedCat, initialPosts])

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedLang !== 'all' || selectedCat !== 'all'

  return (
    <div className="w-full">
      {/* Crisp Filter Bar */}
      <div className="mb-10 border-b border-slate-300 pb-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
              size={16}
            />
            <input
              type="search"
              aria-label="Search articles on this page"
              placeholder="Search articles on this page"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-slate-400 bg-white focus:border-[#3A57FC] transition-colors text-sm text-[#0B0C0E] placeholder:text-slate-600"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#E5E7EB] bg-white">
              {[
                { id: 'all' as CategoryFilter, label: 'All' },
                { id: 'nextjs' as CategoryFilter, label: 'Next.js' },
                { id: 'cursor' as CategoryFilter, label: 'Cursor' },
                { id: 'ai' as CategoryFilter, label: 'AI' },
                { id: 'wordpress' as CategoryFilter, label: 'WordPress' },
              ].map((cat) => {
                const active = selectedCat === cat.id
                return (
                  <button
                    key={cat.id}
                    aria-pressed={active}
                    type="button"
                    onClick={() => setSelectedCat(cat.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#4B5563] hover:text-[#0B0C0E]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#3A57FC]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Language Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-white border border-[#E5E7EB] font-mono text-[11px]">
              <span className="px-2 text-[#6B7280] inline-flex items-center">
                <Globe className="w-3.5 h-3.5" />
              </span>
              {(['all', 'en', 'id'] as const).map((lang) => (
                <button
                  key={lang}
                  aria-pressed={selectedLang === lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  className={`px-2.5 py-1 rounded-lg uppercase font-semibold transition-colors cursor-pointer ${
                    selectedLang === lang
                      ? 'bg-[#0B0C0E] text-white'
                      : 'text-[#4B5563] hover:text-[#0B0C0E]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB] font-mono text-xs text-[#4B5563]">
            <span>
              Showing {filteredPosts.length} article{filteredPosts.length === 1 ? '' : 's'} matching filters
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedLang('all')
                setSelectedCat('all')
              }}
              className="font-semibold text-[#3A57FC] hover:text-[#FF8800] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Posts grid */}
      {filteredPosts.length > 0 ? (
        <ArticleIndex posts={filteredPosts} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-12 text-center">
          <Filter className="w-7 h-7 text-[#6B7280] mb-3" />
          <p className="font-display text-lg font-bold text-[#0B0C0E]">
            No articles match your filters
          </p>
          <p className="mt-2 text-sm text-[#4B5563] max-w-sm">
            Try switching topics or changing the language selection to view more articles.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setSelectedLang('all')
              setSelectedCat('all')
            }}
            className="mt-5 btn-primary px-5 py-2.5 rounded-md text-xs font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {!hasActiveFilters && (
        <BlogPagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </div>
  )
}
