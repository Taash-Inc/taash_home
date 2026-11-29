import Image from 'next/image';

/**
 * Real photographs of real people (Pexels; see docs/image-credits.md), replacing AI-generated
 * images in Nov 2026: visitors can spot generated photos, and a new tax app can't afford to
 * look fake. Two were shot in Abuja. `position` keeps each face clear of the caption scrim.
 */
const AUDIENCES = [
  {
    image: '/people/freelancer.jpg',
    position: '50% 20%',
    title: 'Freelancers',
    description: 'Track income, record expenses, and stay tax-ready without stress.',
  },
  {
    image: '/people/creator.jpg',
    position: '50% 45%',
    title: 'Creators',
    description: 'Manage income from content, brand deals and platforms in one place.',
  },
  {
    image: '/people/small-business.jpg',
    position: '50% 52%',
    title: 'Small Businesses',
    description: 'Manage business income and expenses without complex accounting tools.',
  },
];

export default function WhoItsFor() {
  return (
    <section id='who-its-for' className='py-24'>
      <div className='mx-auto max-w-7xl px-6'>
        <p className='mb-4 flex items-center gap-2.5 text-xs font-bold tracking-[0.12em] text-ink-700 uppercase'>
          <span aria-hidden='true' className='h-px w-6 bg-ink-300' />
          Who it&apos;s for
        </p>
        <h2 className='text-[clamp(1.75rem,3.2vw,2rem)] font-bold tracking-tight text-ink-1000'>
          Built for the New Nigerian Workforce
        </h2>
        <p className='mt-3 max-w-[56ch] text-lg text-ink-700'>
          Whether you&apos;re freelancing, creating content, or running a small business — Taash
          keeps your finances clean and compliant.
        </p>

        <ul className='mt-9 grid gap-4 sm:grid-cols-3 sm:gap-5'>
          {AUDIENCES.map((audience) => (
            <li
              key={audience.title}
              className='relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-100'>
              <Image
                src={audience.image}
                alt=''
                fill
                sizes='(min-width: 640px) 33vw, 100vw'
                className='object-cover'
                style={{ objectPosition: audience.position }}
              />
              {/* Scrim solved for contrast, independent of the photo: the caption starts below
                  the panel's 64px top padding, past the point where the gradient reaches 0.90,
                  and even a pure-white pixel under 0.90 navy leaves white text above 4.5:1. */}
              <div
                className='absolute inset-x-0 bottom-0 px-5 pt-16 pb-6'
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, rgb(15 23 42 / 0.62) 14%, rgb(15 23 42 / 0.90) 32%, rgb(15 23 42 / 0.95) 100%)',
                }}>
                <h3 className='text-xl font-semibold text-white'>{audience.title}</h3>
                <p className='mt-1 text-[0.9375rem] leading-relaxed text-white/[0.92]'>
                  {audience.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
