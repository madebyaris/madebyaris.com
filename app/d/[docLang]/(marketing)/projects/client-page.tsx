'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Briefcase } from 'lucide-react'
import { projects } from './server-page'
import { OpenSourceProjects } from '@/components/page/open-source-projects'
import { CtaBand } from '@/components/page/cta-band'
import { PageHero } from '@/components/page/hero'
import { contactHref } from '@/lib/contact-services'
import { Reveal } from '@/components/motion/architectural-motion'

const aiProjectNotes = [
  {
    code: '01',
    title: 'AI SEO that researches, writes, and tests itself',
    problem:
      'Content teams guess which topics and headlines will work, and learn slowly because every test takes manual work.',
    built:
      'An AI system that researches a topic on its own, writes the content, runs A/B tests across versions, and uses each result to pick better next time.',
  },
  {
    code: '02',
    title: 'Indonesian legal AI grounded in expert knowledge',
    problem:
      'A general model answers Indonesian legal questions from memory alone, which is too unreliable for legal work.',
    built:
      'An AI application built with input from Indonesian law lecturers and professors, so answers draw on structured expert knowledge alongside the base model.',
  },
  {
    code: '03',
    title: 'Full architecture for a high-volume AI product',
    problem:
      'An AI workflow that handles a handful of records smoothly falls over when it has to process a thousand at once.',
    built:
      'The full stack, network, VPS, and LLM harness (prompts, tools, and retries) tuned to process a thousand records in a single run.',
  },
]

const whatToCheck = [
  {
    code: '01',
    title: 'Public AI and Rust code',
    desc: 'Inspect my open-source repos on GitHub to see how I structure agents, MCP servers, and Rust tools.',
  },
  {
    code: '02',
    title: 'Speed on a phone',
    desc: 'Open any client web build on mobile data. That is how most users experience production apps.',
  },
  {
    code: '03',
    title: 'Breadth of stacks',
    desc: 'From Rust CLIs and AI systems to Next.js, Laravel, PostgreSQL, and WordPress, across 13+ years.',
  },
]

const heroProofStats = [
  {
    value: '515+ ★',
    label: 'GitHub stars',
    note: 'Public AI, Rust & SEO tools',
  },
  {
    value: '6 repos',
    label: 'Open-source projects',
    note: 'nca, Spec Kit, rankmyseo/skills',
  },
  {
    value: 'RankMySEO',
    label: 'In-house AI SaaS',
    note: 'Rank & AI search tracking',
  },
  {
    value: '13+ yrs',
    label: 'Production engineering',
    note: `${projects.length} live client web builds`,
  },
]

export default function ClientProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = [...new Set(projects.map((p) => p.category))]
  const filteredProjects = selectedCategory
    ? projects.filter((p) => p.category === selectedCategory)
    : projects

  return (
    <>
      <PageHero
        variant="cobalt"
        title="AI tools, open source and live client work"
        visual={
          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
            {heroProofStats.map(stat => (
              <div key={stat.label} className="border-t border-white/30 pt-4">
                <dt className="text-sm text-white">{stat.label}</dt>
                <dd className="text-2xl font-medium tracking-tight text-white">{stat.value}</dd>
                <dd className="text-sm text-white">{stat.note}</dd>
              </div>
            ))}
          </dl>
        }
        actions={
          <div className="flex flex-wrap gap-5">
            <a href="#projects-open-source" className="inline-flex gap-2 items-center underline underline-offset-4">Browse the code <ArrowRight className="size-4" /></a>
            <a href="#live-work" className="inline-flex gap-2 items-center underline underline-offset-4">See client sites <ArrowRight className="size-4" /></a>
          </div>
        }
      >
        You can read my open-source AI and Rust code and visit {projects.length} client sites.
        My recent client AI work is under NDA, so I describe the architecture without naming clients.
      </PageHero>

      <section className="w-full bg-[#F8FAFC] border-b border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <OpenSourceProjects
            id="projects-open-source"
            className="mb-0"
            title="Open-source AI and developer tools"
            intro="Public repositories I build and maintain in Rust and TypeScript. Inspect the architecture, tests, and commit history directly."
          />

          {/* 3-Column What to Check Rail */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-[#E5E7EB] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB] overflow-hidden shadow-xs">
            {whatToCheck.map((item) => (
              <div key={item.title} className="p-6">
                <span className="inline-block font-mono text-xs font-bold text-[#0B0C0E] bg-[#F1F5F9] border border-[#E5E7EB] rounded px-2 py-0.5 mb-3">
                  CHECK {item.code}
                </span>
                <h2 className="font-display text-base font-bold text-[#0B0C0E] mb-1.5">
                  {item.title}
                </h2>
                <p className="text-sm text-[#525660] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: GENERALIZED NDA AI ARCHITECTURE NOTES (OBSIDIAN DARK BAND)
          ================================================================ */}
      <section
        className="w-full ahrefs-dark-band text-white py-16 md:py-24"
        aria-labelledby="projects-ai-notes"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-10 md:mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB866] block mb-2.5">
                02 / Client AI Architecture
              </span>
              <h2
                id="projects-ai-notes"
                className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mb-3"
              >
                Selected AI systems <span className="text-[#FFB866]">(under NDA)</span>
              </h2>
              <p className="text-base text-zinc-300 leading-relaxed">
                Client details stay private. These generalized notes show the types of production AI problems I solve.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiProjectNotes.map((item) => (
              <div
                key={item.title}
                className="border-t border-white/40 py-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-[#FFB866]">
                      CASE {item.code}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-300 border border-white/15 bg-white/[0.06] rounded px-2 py-0.5">
                      NDA
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-5 leading-snug">
                    {item.title}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mb-1">
                        The problem
                      </p>
                      <p className="text-sm text-zinc-300 leading-relaxed">{item.problem}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB866] mb-1">
                        What I built
                      </p>
                      <p className="text-sm text-zinc-200 leading-relaxed">{item.built}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 4: LIVE CLIENT WEB PRODUCTS (WHITE)
          ================================================================ */}
      <section id="live-work" className="w-full bg-[#FFFFFF] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <span className="section-index block mb-2">03 / Production Web Archive</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0B0C0E] tracking-tight mb-2">
                Live client <span className="gradient-text">web products</span>
              </h2>
              <p className="text-base text-[#525660] leading-relaxed">
                {projects.length} public web apps, marketplaces, portals, and commerce sites shipped across Next.js, React, Node.js, Laravel, and WordPress.
              </p>
            </div>
            <span className="inline-flex self-start md:self-auto rounded-md border border-[#E5E7EB] bg-[#F1F5F9] px-3 py-1.5 font-mono text-xs font-semibold text-[#0B0C0E]">
              Showing {filteredProjects.length} of {projects.length}
            </span>
          </div>

          {/* Animated Category Filter Rail */}
          <div className="flex flex-wrap gap-1.5 mb-8 p-1.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
            {[null, ...categories].map((category) => {
              const isActive = selectedCategory === category
              const label = category ?? 'All projects'
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#525660] hover:text-[#0B0C0E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#0B0C0E]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </div>

          <ul className="divide-y divide-slate-300 border-y border-slate-300">
            {filteredProjects.map(project => (
              <li key={project.id}>
                <a href={project.link} aria-label={`Visit site: ${project.title} (opens in a new tab)`} target="_blank" rel="noopener noreferrer"
                  className="group grid gap-5 sm:gap-8 grid-cols-[1fr_auto] sm:grid-cols-[9rem_1fr_auto] items-center py-7">
                  <div className="flex items-center sm:justify-center">
                    {project.logo ? (
                      <Image src={project.logo} alt="" width={144} height={80} className="object-contain max-h-16" />
                    ) : <Briefcase aria-hidden="true" />}
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-sm text-[#0B0C0E]">{project.category}</p>
                    <h3 className="text-2xl font-bold tracking-tight group-hover:underline">{project.title}</h3>
                    <p className="text-[#41495B] max-w-2xl mt-1">{project.description}</p>
                    <p className="text-sm mt-3 text-slate-600">{project.tags.join(' · ')}</p>
                  </div>
                  <span className="col-start-2 row-start-1 sm:col-start-3 flex items-center gap-1 text-sm font-semibold text-[#0B0C0E]">
                    Visit site <ArrowUpRight className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================================================================
          BAND 5: FINAL CTA BAND (SLATE)
          ================================================================ */}
      <section className="w-full bg-[#F8FAFC] border-t border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <CtaBand
            className="mb-0"
            title="Want to build something like this together?"
            body="Tell me what you are shipping, whether it is an AI agent system, a full-stack web product, or a performance rebuild. I reply within 24 hours."
            primary={{ href: contactHref('ai-implementation'), label: 'Send me your project' }}
            secondary={{ href: '/services', label: 'Compare services' }}
          />
        </div>
      </section>
    </>
  )
}
