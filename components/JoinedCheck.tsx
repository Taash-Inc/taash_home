'use client';

import { sendClientReport } from '@/lib/client-report';
import { markJoined } from '@/lib/waitlist-store';
import { Turnstile } from '@marsidev/react-turnstile';
import { useEffect, useRef, useState } from 'react';

type Status = 'checking' | 'confirmed' | 'held';

/**
 * Finishes a signup that was sent as plain HTML, before the homepage's JavaScript had loaded
 * (lib/waitlist-form-post.ts). The server held it because no Cloudflare check could run; this
 * page is small, so its JavaScript arrives quickly, runs the check and sends the token with the
 * signup's signed handle to /api/waitlist/confirm, which approves it. Every signup that can run
 * JavaScript still passes Cloudflare. If the check never passes, the signup stays held and Slack
 * already has the approval link, so the visitor is told they're on the list either way.
 */
export default function JoinedCheck({ handle }: { handle: string | null }) {
  const [status, setStatus] = useState<Status>(handle ? 'checking' : 'held');
  const sentRef = useRef(false);

  // The homepage's forms then show "You're on the list" instead of asking again.
  useEffect(() => {
    markJoined('');
  }, []);

  const confirm = async (token: string) => {
    if (sentRef.current || !handle) return;
    sentRef.current = true;
    try {
      const response = await fetch('/api/waitlist/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirm: handle, turnstileToken: token }),
        keepalive: true,
      });
      setStatus(response.ok ? 'confirmed' : 'held');
      // 410 is an expired handle (10 minutes): the signup is held and Slack has the link.
      if (!response.ok && response.status !== 410) {
        sendClientReport({ type: 'signup-failed', reason: `joined-confirm-${response.status}`, placement: 'joined' });
      }
    } catch {
      setStatus('held');
      sendClientReport({ type: 'signup-failed', reason: 'joined-confirm-network', placement: 'joined' });
    }
  };

  if (!handle) return null;
  return (
    <div className='mt-4'>
      <Turnstile
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'}
        onSuccess={(token) => void confirm(token)}
        onError={() => setStatus('held')}
        onUnsupported={() => setStatus('held')}
        options={{ theme: 'light', appearance: 'interaction-only', size: 'flexible' }}
      />
      <p aria-live='polite' className='text-sm text-ink-600'>
        {status === 'checking' ? 'Finishing a quick security check…' : status === 'confirmed' ? 'All confirmed.' : ''}
      </p>
    </div>
  );
}
