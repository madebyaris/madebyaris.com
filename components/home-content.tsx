import Image from 'next/image'
import Link from 'next/link'
import type { Post, Project, Category, Tag } from '@/lib/types'
import { blurDataURLs } from '@/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import { SpotlightSurface } from '@/components/motion/architectural-motion'
import { ArticleIndex } from '@/components/article-index'

interface ProcessedPost extends Omit<Post, 'categories' | 'tags'> {
  categories: Category[]
  tags: Tag[]
}

interface HomeContentProps {
  type: 'projects' | 'posts'
  initialData: Project[] | ProcessedPost[]
}

function EmptyState({ type }: { type: 'projects' | 'posts' }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-12 text-center">
      <p className="font-display text-lg font-bold text-[#0B0C0E]">No {type} to show yet</p>
      <p className="mt-2 text-sm text-[#525660]">
        New {type} appear here as soon as we publish them.
      </p>
    </div>
  )
}

export function HomeContent({ type, initialData }: HomeContentProps) {
  if (type === 'projects') {
    const projects = initialData as Project[]
    return (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.length > 0 ? (
          projects.map((project) => (
            <SpotlightSurface
              key={project.id}
              tone="paper"
              className="rounded-2xl border border-[#E5E7EB] bg-white hover:border-[#0B0C0E] transition-all"
            >
              <article className="group flex flex-col h-full">
                {project.acf?.featured_image && (
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E7EB] bg-[#0B0C0E]">
                    <Image
                      src={project.acf.featured_image.url}
                      alt={project.acf.featured_image.alt}
                      width={600}
                      height={375}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      placeholder="blur"
                      blurDataURL={blurDataURLs.tech}
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col justify-between grow">
                  <div>
                    <h2
                      className="font-display line-clamp-2 text-lg font-bold text-[#0B0C0E] group-hover:text-[#3A57FC] transition-colors"
                      dangerouslySetInnerHTML={{ __html: project.title.rendered }}
                    />
                    <div
                      className="mt-2 line-clamp-2 text-sm text-[#525660]"
                      dangerouslySetInnerHTML={{ __html: project.content.rendered }}
                    />
                    {project.acf?.technologies && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.acf.technologies.map((tech: string) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10.5px] text-[#0B0C0E]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex gap-4 font-mono text-xs">
                    {project.acf?.project_url && (
                      <Link
                        href={project.acf.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B0C0E] hover:text-[#3A57FC] inline-flex items-center gap-1 transition-colors"
                      >
                        Visit site
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {project.acf?.github_url && (
                      <Link
                        href={project.acf.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#525660] hover:text-[#0B0C0E] inline-flex items-center gap-1 transition-colors"
                      >
                        Read code
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </SpotlightSurface>
          ))
        ) : (
          <EmptyState type={type} />
        )}
      </div>
    )
  }

  const posts = initialData as ProcessedPost[]
  return posts.length ? <ArticleIndex posts={posts} heading="h3" /> : <EmptyState type={type} />
}
