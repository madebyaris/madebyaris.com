import Image from 'next/image'

interface HeroImageProps {
  src: string
  alt: string
}

// Generated service illustrations are all 1280x720.
export function HeroImage({ src, alt }: HeroImageProps) {
  return (
    <figure className="relative mx-auto w-full max-w-xl lg:rotate-2">
      <div className="overflow-hidden rounded-md border-4 border-white shadow-[10px_12px_0_#182FAF]">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={720}
          sizes="(min-width: 1024px) 430px, (min-width: 640px) 576px, 100vw"
          loading="eager"
          className="w-full h-auto"
        />
      </div>
    </figure>
  )
}
