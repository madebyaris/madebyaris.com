export type RouteChrome = 'cobalt' | 'obsidian' | 'light'

export function normalizePathname(pathname: string | null): string {
  if (!pathname) return '/'
  const stripped = pathname.replace(/^\/d\/(en|id)(?=\/|$)/, '') || '/'
  return stripped.length > 1 && stripped.endsWith('/') ? stripped.slice(0, -1) : stripped
}

const FULL_BLEED_ROUTES = new Set([
  '/',
  '/about',
  '/services',
  '/projects',
  '/contact',
  '/blog',
  '/ai-implementation',
  '/jasa-implementasi-ai',
  '/product-engineering',
  '/jasa-pengembangan-produk',
  '/services/ai-search-geo-aeo',
  '/services/vibe-code-friend',
  '/guides/cursor',
])

/** Header chrome is paper on every route after the studio redesign. */
export function getRouteChrome(pathname: string | null): RouteChrome {
  void pathname
  return 'light'
}

export function isFullBleedRoute(pathname: string | null): boolean {
  const path = normalizePathname(pathname)
  return FULL_BLEED_ROUTES.has(path) || path.startsWith('/blog/p/')
}
