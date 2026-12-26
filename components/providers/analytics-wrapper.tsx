'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { rememberFirstPage } from '@/lib/first-page';

const AnalyticsProvider = dynamic(
  () => import('@/components/analytics-provider').then(mod => mod.AnalyticsProvider),
  { ssr: false }
);

export function AnalyticsWrapper() {
  // Eagerly mounted on every page, so the landing page is remembered even
  // when a visitor navigates away before the lazy analytics chunk loads.
  useEffect(rememberFirstPage, []);

  return <AnalyticsProvider />;
}

// Add default export for better HMR support
export default AnalyticsWrapper; 