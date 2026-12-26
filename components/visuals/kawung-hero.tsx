import Image from 'next/image'
import kawungLight from '@/public/halftone/kawung-light.webp'

/** Hero artwork for pages with no specific example to show: the kawung motif, pale on the hero ground. */
export function KawungHero() {
  return (
    <div data-visual aria-hidden="true" className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
      <Image
        src={kawungLight}
        alt=""
        width={1200}
        height={1200}
        priority
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 280px"
        className="h-auto w-full opacity-90"
      />
    </div>
  )
}
