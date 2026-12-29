import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PrivacyPage, { metadata as privacyMetadata } from '@/app/privacy/page';
import TermsPage, { metadata as termsMetadata } from '@/app/terms/page';
import { LEGAL_VERSION, legalDate } from './legal';

const terms = renderToStaticMarkup(TermsPage());
const privacy = renderToStaticMarkup(PrivacyPage());
const PAGES = [
  ['/terms', terms],
  ['/privacy', privacy],
] as const;

const idsIn = (html: string) => [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);

describe('legalDate', () => {
  it('is the day the version names, whatever the server’s time zone', () => {
    expect(legalDate('2026-12-23')).toBe('23 December 2026');
    expect(legalDate('2027-01-01.2')).toBe('1 January 2027');
  });

  it('refuses a version the app would refuse', () => {
    for (const bad of ['23-12-2026', '2026-12-23b', 'v2', '']) expect(() => legalDate(bad)).toThrow();
  });
});

describe('the Terms and the Privacy Policy', () => {
  it.each(PAGES)('%s shows the shared version and its date', (_path, html) => {
    expect(html).toContain(`Version ${LEGAL_VERSION}`);
    expect(html).toContain(`Last updated ${legalDate(LEGAL_VERSION)}`);
  });

  // The uptime check reads the page's HTML for these words.
  it('keeps the words the uptime check looks for', () => {
    expect(termsMetadata.description).toContain('Terms and Conditions for using Taash');
    expect(privacyMetadata.description).toContain('how we collect, use, and protect your personal information');
  });

  it.each(PAGES)('%s has no repeated section id', (_path, html) => {
    const ids = idsIn(html);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(PAGES)('%s links only to sections that exist', (path, html) => {
    const ids: Record<string, string[]> = { '/terms': idsIn(terms), '/privacy': idsIn(privacy) };
    const links = [...html.matchAll(/href="(\/terms|\/privacy)?#([^"]+)"/g)];
    expect(links.length).toBeGreaterThan(10);
    for (const [, page = path, id] of links) expect(ids[page], `${page}#${id}`).toContain(id);
  });

  it('calls the Terms what the app calls them', () => {
    expect(termsMetadata.title).toBe('Terms of Service');
    expect(terms).toContain('>Terms of Service</h1>');
    expect(terms).not.toMatch(/Terms (&amp;|and) Conditions/);
  });

  it.each(PAGES)('%s gives the refund limit as 12 months', (_path, html) => {
    expect(html).toContain('in any 12 months');
    expect(html).not.toMatch(/limit of one for each tax year|refund for each tax year/);
  });

  it.each(PAGES)('%s says what goes on after the account, and when a bank is disconnected', (_path, html) => {
    const words = html.replaceAll('&#x27;', "'").replace(/\s+/g, ' ');
    expect(words).toContain("Deleting your account doesn't stop Apple's payments. Turn them off with Apple first.");
    expect(words).toContain('On Free and the Tax Pack, Taash disconnects your bank 30 days after you link it.');
  });

  it('says that an iPhone Pass renews by itself', () => {
    expect(terms).toContain('A Pass bought on an iPhone renews until you turn it off with Apple.');
    expect(terms.replace(/\s+/g, ' ')).toContain('A Pass bought through Apple renews by itself');
  });

  it('does not bring back what Taash no longer has', () => {
    for (const [, html] of PAGES) {
      expect(html).not.toMatch(/CPA|\bCAC\b|Okra|NDPR|reverse logistics|registered entity|audit log/i);
    }
  });
});
