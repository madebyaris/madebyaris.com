'use client'

import { useState, useSyncExternalStore, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { sendContactEmail } from '@/app/actions/contact'
import { readFirstPage } from '@/lib/first-page'
import { contactServices, serviceAnchor } from '@/lib/contact-services'
import {
  ArrowUpRight,
  AlertCircle,
  Loader2,
  ChevronDown,
} from 'lucide-react'
import {
  ReuiAlert,
  ReuiAlertDescription,
  ReuiAlertTitle,
} from '@/components/reui/alert'

const fieldClass =
  'flex w-full rounded-md border border-[#BAC1CE] bg-white px-4 py-3 text-base text-[#0B0C0E] placeholder:text-[#687183] transition-colors focus:border-[#3A57FC] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A57FC]/20 disabled:cursor-not-allowed disabled:opacity-50'
const labelClass =
  'block text-sm font-semibold text-[#151A27]'

function subscribeToFragment(notify: () => void) {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

export function ContactForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const hash = useSyncExternalStore(subscribeToFragment, () => window.location.hash, () => '')
  // Keep published links with ?service= working.
  const initialService = contactServices.find(s => `#${serviceAnchor(s.id)}` === hash)?.id
    ?? contactServices.find(s => s.id === searchParams.get('service'))?.id
    ?? 'ai-implementation'

  const [choice, setChoice] = useState<{ from: string; value: string } | null>(null)
  const selectedService = choice?.from === initialService ? choice.value : initialService
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(null)
    formData.set('firstPage', readFirstPage())

    startTransition(async () => {
      const result = await sendContactEmail(formData)

      if (result.error) {
        setError(result.error)
        return
      }

      // Its page view is how submissions are counted.
      router.push('/contact/sent')
    })
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="service" className={labelClass}>
          What do you need?
        </label>
        <div className="relative">
          <select
            id="service"
            name="service"
            value={selectedService}
            onChange={(e) => setChoice({ from: initialService, value: e.target.value })}
            required
            className={`${fieldClass} h-13 appearance-none pr-10 cursor-pointer`}
          >
            <option value="" disabled>
              Pick the closest one
            </option>
            {contactServices.map((service) => (
              <option key={service.id} value={service.id}>
                {service.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={`${fieldClass} h-11`}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={`${fieldClass} h-11`}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className={labelClass}>
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="What you're building, your current site or repo (if any), and when you need it."
          className={`${fieldClass} min-h-[150px] resize-y leading-relaxed`}
        />
      </div>

      {error && (
        <ReuiAlert variant="destructive">
          <AlertCircle />
          <ReuiAlertTitle>Could not send your request</ReuiAlertTitle>
          <ReuiAlertDescription>{error}</ReuiAlertDescription>
        </ReuiAlert>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB]">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2944E0] hover:bg-[#142998] text-white font-bold px-6 py-3.5 text-sm transition-all hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50 cursor-pointer group"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending request...</span>
            </>
          ) : (
            <>
              <span>Send my project</span>
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </>
          )}
        </button>

        <p className="font-mono text-[11px] text-[#6B7280]">
          No sales call required. Plain answer within 24h.
        </p>
      </div>
    </form>
  )
}
