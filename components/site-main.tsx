'use client'

import { usePathname } from 'next/navigation'
import { isFullBleedRoute } from '@/lib/chrome-routes'

export function SiteMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  if (isFullBleedRoute(pathname)) {
    return (
      <main id="main-content" className="flex-1 w-full bg-[#F4F0E7] relative">
        {children}
      </main>
    )
  }

  return (
    <main id="main-content" className="flex-1 w-full bg-[#F4F0E7] relative overflow-x-clip">
      <div className="cobalt-hero-rail max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 md:pt-14 pb-16 md:pb-24">
        {children}
      </div>
    </main>
  )
}
