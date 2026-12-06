import JoinedCheck from '@/components/JoinedCheck';
import { isConfirmHandle } from '@/lib/waitlist-form-post';
import { WHATSAPP_SHARE_HREF } from '@/lib/waitlist-share';
import type { Metadata } from 'next';
import Link from 'next/link';

/**
 * Where the plain HTML waitlist form lands: a visitor who pressed Join before the page's
 * JavaScript had loaded (slow phones; lib/waitlist-form-post.ts). The JavaScript form shows its
 * own success panel and never comes here. No name or email is ever in this URL: only the outcome,
 * or for a held signup its signed 10-minute handle (`c`), which JoinedCheck uses to run
 * Cloudflare's check and approve it. Analytics drop `c` (components/SiteAnalytics.tsx).
 */
export const metadata: Metadata = {
  title: 'Waitlist',
  robots: { index: false, follow: false },
};

const OUTCOMES = {
  joined: {
    title: 'You’re on the list!',
    body: 'We’ll email you when Taash launches. Early members get a lifetime discount.',
  },
  busy: {
    title: 'Lots of people are joining right now',
    body: 'We couldn’t add you this time. Please try again in a few minutes.',
  },
  invalid: {
    title: 'Please check your details',
    body: 'We need your first name and a valid email address. Go back and try again.',
  },
  failed: {
    title: 'Something went wrong on our side',
    body: 'We couldn’t add you this time, and we’ve been alerted. Please try again.',
  },
} as const;

type Outcome = keyof typeof OUTCOMES;
const isOutcome = (value: unknown): value is Outcome =>
  typeof value === 'string' && Object.hasOwn(OUTCOMES, value);

export default async function JoinedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { status, c } = await searchParams;
  const outcome: Outcome = isOutcome(status) ? status : 'joined';
  const { title, body } = OUTCOMES[outcome];
  const joined = outcome === 'joined';
  const handle = joined && isConfirmHandle(c) ? c : null;

  return (
    <main className='flex min-h-screen items-center bg-[#f8fafc] px-6 py-16'>
      <div className='mx-auto w-full max-w-md rounded-[1.75rem] bg-white p-6 text-center shadow-[0_18px_50px_-24px_rgb(15_23_42/0.35)] ring-1 ring-ink-1000/[0.06] sm:p-8'>
        <h1 role='status' className='text-2xl font-bold tracking-tight text-ink-1000'>
          {title}
        </h1>
        <p className='mx-auto mt-2 max-w-sm text-ink-700'>{body}</p>
        {joined && <JoinedCheck handle={handle} />}
        {joined ? (
          <a
            href={WHATSAPP_SHARE_HREF}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#25D366] px-6 font-semibold text-ink-1000'>
            Tell a friend on WhatsApp
          </a>
        ) : (
          <Link
            href='/#waitlist'
            prefetch={false}
            className='mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-ink-1000 px-6 font-semibold text-white'>
            Try again
          </Link>
        )}
        <Link
          href='/'
          prefetch={false}
          className='mt-4 inline-flex min-h-11 items-center font-semibold text-brand-700'>
          Back to Taash
        </Link>
      </div>
    </main>
  );
}
