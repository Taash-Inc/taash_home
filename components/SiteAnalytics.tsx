'use client';

import { readCampaignVisit } from '@/lib/waitlist-attribution';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

/**
 * Remembers the campaign tags of the visit (lib/waitlist-attribution.ts).
 *
 * Vercel Web Analytics and Speed Insights used to be mounted here as React components, which
 * load their scripts only after hydration. They now load from the page's <head>
 * (lib/early-analytics.ts, app/layout.tsx), which also strips private query parameters
 * (the email-preferences token, the held-signup handle) before any event leaves the browser.
 */
function CaptureCampaignVisit() {
  const searchParams = useSearchParams();
  useEffect(() => {
    readCampaignVisit();
  }, [searchParams]);
  return null;
}

export default function SiteAnalytics() {
  return (
    <Suspense fallback={null}>
      <CaptureCampaignVisit />
    </Suspense>
  );
}
