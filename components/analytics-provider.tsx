'use client'

import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"
import { useEffect } from "react"
import { rememberFirstPage } from "@/lib/first-page"

export function AnalyticsProvider() {
  useEffect(rememberFirstPage, [])

  return (
    <>
      <SpeedInsights />
      <Analytics />
    </>
  )
} 