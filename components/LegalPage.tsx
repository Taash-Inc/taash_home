import { LEGAL_VERSION, legalDate } from '@/lib/legal';
import Link from 'next/link';
import type { ReactNode } from 'react';

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * The layout the Terms and the Privacy Policy share. People open both from the app, on a phone,
 * while signing up: so the short version comes first and the contents list starts closed.
 */
export default function LegalPage({
  title,
  shortVersion,
  sections,
  changes,
}: {
  title: string;
  shortVersion: string[];
  sections: LegalSection[];
  /** What is different from the version before, one plain line each. */
  changes: string[];
}) {
  const all: LegalSection[] = [
    ...sections,
    { id: 'what-changed', title: 'What changed in this version', body: <List items={changes} /> },
  ];

  return (
    <main id='top' className='min-h-screen bg-white'>
      <div className='bg-ink-1000 text-white'>
        <div className='mx-auto max-w-3xl px-5 py-8 sm:px-6 sm:py-14'>
          <Link
            href='/'
            className='-ml-1 inline-flex min-h-11 items-center gap-1 rounded-sm px-1 text-ink-300 transition-colors hover:text-white'>
            <span aria-hidden='true'>←</span> Back to home
          </Link>
          <h1 className='mt-3 text-3xl font-bold sm:text-5xl'>{title}</h1>
          <p className='mt-3 text-ink-300'>
            Last updated {legalDate(LEGAL_VERSION)}
            <br />
            Version {LEGAL_VERSION}
          </p>
        </div>
      </div>

      <div className='mx-auto max-w-3xl px-5 py-8 leading-relaxed text-ink-800 sm:px-6 sm:py-12'>
        <section aria-labelledby='short-version' className='rounded-xl bg-brand-50 p-5 sm:p-6'>
          <h2 id='short-version' className='text-xl font-bold text-ink-1000'>
            The short version
          </h2>
          <List items={shortVersion} />
        </section>

        <details className='mt-6 rounded-xl border border-ink-200'>
          <summary className='min-h-11 cursor-pointer px-5 py-3 font-semibold text-ink-1000'>
            On this page
          </summary>
          <ol className='border-t border-ink-200 py-2'>
            {all.map(({ id, title: heading }, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className='flex min-h-11 items-center gap-3 px-5 py-2 text-brand-700 hover:underline'>
                  <span className='w-5 shrink-0 text-right text-ink-600'>{i + 1}</span>
                  {heading}
                </a>
              </li>
            ))}
          </ol>
        </details>

        {all.map(({ id, title: heading, body }, i) => (
          <section key={id} id={id} className='scroll-mt-6 pt-10'>
            <h2 className='text-xl font-bold text-ink-1000 sm:text-2xl'>
              {i + 1}. {heading}
            </h2>
            {body}
          </section>
        ))}

        <p className='mt-10 border-t border-ink-200 pt-4'>
          <a href='#top' className='inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline'>
            Back to top
          </a>
        </p>
      </div>
    </main>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className='mt-3'>{children}</p>;
}

/** A heading inside a section. */
export function Sub({ children }: { children: ReactNode }) {
  return <h3 className='mt-6 font-bold text-ink-1000'>{children}</h3>;
}

/** A bulleted list whose items hold bold words or links, each its own <li>. */
export function Bullets({ children }: { children: ReactNode }) {
  return <ul className='mt-3 list-disc space-y-2 pl-5 marker:text-ink-500'>{children}</ul>;
}

/** A bulleted list of plain sentences. */
export function List({ items }: { items: string[] }) {
  return (
    <Bullets>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Bullets>
  );
}

export function Mail({ to }: { to: string }) {
  return (
    <a href={`mailto:${to}`} className='font-medium text-brand-700 underline underline-offset-2'>
      {to}
    </a>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className='font-medium text-brand-700 underline underline-offset-2'>
      {children}
    </Link>
  );
}
