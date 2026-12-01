import { describe, expect, it } from 'vitest';
import { browserOf, isOwnScript, isReportType, scrub } from './client-report';

describe('scrub', () => {
  it('removes email addresses, long numbers, tokens and query strings', () => {
    expect(scrub('Failed for ada.obi@example.com')).toBe('Failed for [email]');
    expect(scrub('Card 4111111111111111 phone 08031234567')).toBe('Card [number] phone [number]');
    expect(scrub(`token ${'a1B2'.repeat(10)} bad`)).toBe('token [token] bad');
    expect(scrub('GET https://www.taash.tax/email-preferences?t=secret failed')).toBe(
      'GET https://www.taash.tax/email-preferences?[…] failed'
    );
  });

  // PR #60 review: only absolute URLs lost their query string, so a relative link such as
  // /email-preferences?t=… (the private unsubscribe token) went to the logs and Slack intact.
  it('removes query strings and fragments from relative links too', () => {
    expect(scrub('/email-preferences?t=secret')).toBe('/email-preferences?[…]');
    expect(scrub('Failed to load /email-preferences?t=abc123 (404)')).toBe('Failed to load /email-preferences?[…] (404)');
    expect(scrub('chunk /_next/static/x.js#frag')).toBe('chunk /_next/static/x.js?[…]');
  });

  it('keeps short, useful error text and caps the length', () => {
    expect(scrub("Cannot read properties of undefined (reading 'map')")).toBe(
      "Cannot read properties of undefined (reading 'map')"
    );
    expect(scrub('x'.repeat(500)).length).toBeLessThanOrEqual(160);
    expect(scrub('line one\nline two')).toBe('line one line two');
  });
});

describe('browserOf', () => {
  it('names the in-app browsers the ads send people from', () => {
    expect(
      browserOf('Mozilla/5.0 (Linux; Android 14; SM-A146P) AppleWebKit/537.36 Chrome/131.0 Mobile Instagram 350.0')
    ).toBe('Instagram in-app on Android');
    expect(browserOf('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) [FBAN/FBIOS;FBAV/480.0]')).toBe(
      'Facebook in-app on iOS'
    );
    expect(browserOf('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Safari/604.1')).toBe(
      'Safari on iOS'
    );
  });
});

it('only accepts known report types', () => {
  expect(isReportType('js-error')).toBe(true);
  expect(isReportType('delete-everything')).toBe(false);
});

describe('isOwnScript', () => {
  const origin = 'https://www.taash.tax';

  it('reports errors from our own built scripts', () => {
    expect(isOwnScript(`${origin}/_next/static/immutable/chunks/0c0hxoamwjsbw.js`, origin)).toBe(true);
  });

  // 1 Dec 2026: Instagram's iOS in-app browser runs its own script in the page, and when it
  // threw (window.webkit.messageHandlers missing) WebKit blamed the page address itself, line 1.
  // That reached Slack as "Where: :1" though none of our code was involved.
  it('ignores errors blamed on the page address, which is where in-app browser scripts land', () => {
    expect(isOwnScript(`${origin}/`, origin)).toBe(false);
    expect(isOwnScript(`${origin}/?utm_source=instagram&utm_medium=social#waitlist`, origin)).toBe(false);
    expect(isOwnScript(`${origin}/blogs/how-to-register-your-tin-in-nigeria`, origin)).toBe(false);
  });

  it('ignores other sites, look-alike hosts and missing file names', () => {
    expect(isOwnScript('https://challenges.cloudflare.com/turnstile/v0/api.js', origin)).toBe(false);
    expect(isOwnScript('https://www.taash.tax.example.com/_next/static/x.js', origin)).toBe(false);
    expect(isOwnScript(undefined, origin)).toBe(false);
    expect(isOwnScript('', origin)).toBe(false);
  });
});
