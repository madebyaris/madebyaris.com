'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Globe, Filter } from 'lucide-react'
import type { Post } from '@/lib/types'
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

function hasTopic(post: Post, topic: string) {
  return post.categories.some(category =>
    typeof category === 'object' && category?.slug?.toLowerCase() === topic
  )
}

export function BlogContent({ initialPosts, currentPage, totalPages }: BlogContentProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLang, setSelectedLang] = useState<LanguageFilter>('all')
  const [selectedCat, setSelectedCat] = useState<CategoryFilter>('all')

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const isIndo = isIndonesianSlug(post.slug)
      if (selectedLang === 'en' && isIndo) return false
      if (selectedLang === 'id' && !isIndo) return false

      if (selectedCat !== 'all' && !hasTopic(post, selectedCat)) return false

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
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-slate-400 bg-white focus:border-[#1A1814] transition-colors text-sm text-[#1A1814] placeholder:text-slate-600"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#DDD6C8] bg-white">
              {[
                { id: 'all' as CategoryFilter, label: 'All' },
                { id: 'nextjs' as CategoryFilter, label: 'Next.js' },
                { id: 'cursor' as CategoryFilter, label: 'Cursor' },
                { id: 'ai' as CategoryFilter, label: 'AI' },
                { id: 'wordpress' as CategoryFilter, label: 'WordPress' },
              ].filter(cat => cat.id === 'all' || initialPosts.some(post => hasTopic(post, cat.id))).map((cat) => {
                const active = selectedCat === cat.id
                return (
                  <button
                    key={cat.id}
                    aria-pressed={active}
                    type="button"
                    onClick={() => setSelectedCat(cat.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#5C574E] hover:text-[#1A1814]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#1A1814]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Language Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-white border border-[#DDD6C8] font-mono text-[11px]">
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
                      ? 'bg-[#1A1814] text-white'
                      : 'text-[#5C574E] hover:text-[#1A1814]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-3 border-t border-[#DDD6C8] font-mono text-xs text-[#5C574E]">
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
              className="font-semibold text-[#1A1814] hover:text-[#C2410C] cursor-pointer"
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
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#DDD6C8] bg-[#FBF8F2] p-12 text-center">
          <Filter className="w-7 h-7 text-[#6B7280] mb-3" />
          <p className="font-display text-lg font-bold text-[#1A1814]">
            No articles match your filters
          </p>
          <p className="mt-2 text-sm text-[#5C574E] max-w-sm">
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
