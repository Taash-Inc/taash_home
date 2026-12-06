import { describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/waitlist/route';
import {
  attributionFromReferer,
  formResultPath,
  isFormPost,
  isSameOriginPost,
  readFormSignup,
} from '@/lib/waitlist-form-post';
import { NextRequest } from 'next/server';

const SITE = 'https://www.taash.tax';

function formRequest(body: string, headers: Record<string, string> = {}) {
  return new NextRequest(`${SITE}/api/waitlist`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', origin: SITE, ...headers },
    body,
  });
}

describe('isSameOriginPost', () => {
  const req = (headers: Record<string, string>) =>
    new Request(`${SITE}/api/waitlist`, { method: 'POST', headers });

  it('accepts our own origin', () => {
    expect(isSameOriginPost(req({ origin: SITE }))).toBe(true);
  });

  it('refuses another site, even with a same-origin referer', () => {
    expect(isSameOriginPost(req({ origin: 'https://evil.example', referer: `${SITE}/` }))).toBe(false);
    expect(isSameOriginPost(req({ origin: 'https://taash.tax.evil.example' }))).toBe(false);
  });

  it('falls back to Fetch Metadata, then the referer, when Origin is missing or null', () => {
    expect(isSameOriginPost(req({ origin: 'null', 'sec-fetch-site': 'same-origin' }))).toBe(true);
    expect(isSameOriginPost(req({ 'sec-fetch-site': 'cross-site', referer: `${SITE}/` }))).toBe(false);
    expect(isSameOriginPost(req({ referer: `${SITE}/?utm_source=ig` }))).toBe(true);
    expect(isSameOriginPost(req({ referer: 'not a url' }))).toBe(false);
    expect(isSameOriginPost(req({}))).toBe(false);
  });
});

describe('attributionFromReferer', () => {
  it('reads the four campaign tags from our own page', () => {
    expect(
      attributionFromReferer(`${SITE}/?utm_source=ig&utm_medium=paid_social&utm_campaign=dec&utm_content=a&fbclid=x`, SITE)
    ).toEqual({ source: 'ig', medium: 'paid_social', campaign: 'dec', content: 'a' });
  });

  it('ignores other sites, untagged pages and junk', () => {
    expect(attributionFromReferer('https://evil.example/?utm_source=ig', SITE)).toBeUndefined();
    expect(attributionFromReferer(`${SITE}/`, SITE)).toBeUndefined();
    expect(attributionFromReferer('::', SITE)).toBeUndefined();
    expect(attributionFromReferer(null, SITE)).toBeUndefined();
  });
});

describe('readFormSignup', () => {
  it('turns the form into the JSON form’s body, marked as sent without JavaScript', async () => {
    const body = await readFormSignup(
      formRequest('firstName=Ada&email=ada%40example.com&profession=Freelancer&extra_info=', {
        referer: `${SITE}/?utm_source=ig&utm_medium=social&utm_campaign=bio`,
      })
    );
    expect(body).toEqual({
      fullName: 'Ada',
      email: 'ada@example.com',
      profession: 'Freelancer',
      extra_info: '',
      turnstileToken: null,
      check: 'no-js',
      attribution: { source: 'ig', medium: 'social', campaign: 'bio', content: null },
    });
  });

  it('refuses a field sent twice, an oversized body and invalid UTF-8', async () => {
    await expect(readFormSignup(formRequest('email=a%40b.co&email=c%40d.co'))).rejects.toMatchObject({ status: 400 });
    await expect(readFormSignup(formRequest(`firstName=${'a'.repeat(5000)}`))).rejects.toMatchObject({ status: 413 });
    await expect(readFormSignup(formRequest('firstName=%FF'))).resolves.toBeTruthy(); // percent-escapes are URLSearchParams' job
    const raw = new NextRequest(`${SITE}/api/waitlist`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new Uint8Array([0x66, 0x3d, 0xff]),
    });
    await expect(readFormSignup(raw)).rejects.toMatchObject({ status: 400 });
  });

  it('detects the form media type with or without a charset', () => {
    expect(isFormPost(formRequest(''))).toBe(true);
    expect(isFormPost(formRequest('', { 'content-type': 'application/x-www-form-urlencoded; charset=UTF-8' }))).toBe(true);
    expect(isFormPost(formRequest('', { 'content-type': 'application/json' }))).toBe(false);
  });
});

describe('formResultPath', () => {
  it('maps each answer to a landing page with no personal data', () => {
    expect(formResultPath(201)).toBe('/joined');
    expect(formResultPath(429)).toBe('/joined?status=busy');
    expect(formResultPath(400)).toBe('/joined?status=invalid');
    expect(formResultPath(415)).toBe('/joined?status=invalid');
    expect(formResultPath(500)).toBe('/joined?status=failed');
  });
});

describe('POST /api/waitlist with the plain form', () => {
  const location = (response: Response) => new URL(response.headers.get('location') ?? '', SITE);

  it('refuses a post from another site without saving anything', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const response = await POST(formRequest('firstName=Ada&email=ada%40example.com', { origin: 'https://evil.example' }));
    expect(response.status).toBe(303);
    expect(location(response).pathname + location(response).search).toBe('/joined?status=invalid');
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('sends a bad email back to try again, with nothing personal in the address', async () => {
    const response = await POST(formRequest('firstName=Ada&email=not-an-email'));
    expect(response.status).toBe(303);
    const next = location(response);
    expect(next.pathname + next.search).toBe('/joined?status=invalid');
    expect(next.href).not.toContain('Ada');
  });

  it('gives a bot that fills the honeypot the success page and saves nothing', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const response = await POST(formRequest('firstName=Ada&email=ada%40example.com&extra_info=spam'));
    expect(response.status).toBe(303);
    expect(location(response).pathname).toBe('/joined');
    expect(location(response).search).toBe('');
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('still answers JSON posts with JSON', async () => {
    const response = await POST(
      new NextRequest(`${SITE}/api/waitlist`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ fullName: 'Ada', email: 'not-an-email' }),
      })
    );
    expect(response.status).toBe(400);
    expect(response.headers.get('location')).toBeNull();
  });
});
