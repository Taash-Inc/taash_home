import { describe, expect, it } from 'vitest';
import {
  ANALYTICS_BOOT_SCRIPT,
  dataAttributes,
  observabilityScripts,
  stripPrivateParams,
} from '@/lib/early-analytics';

const SITE = 'https://www.taash.tax';

describe('stripPrivateParams', () => {
  it('removes the private parameter on its own page only', () => {
    expect(stripPrivateParams(`${SITE}/email-preferences?t=secret&x=1`, SITE)).toBe(`${SITE}/email-preferences?x=1`);
    expect(stripPrivateParams(`${SITE}/joined?c=abc.123.def`, SITE)).toBe(`${SITE}/joined`);
    expect(stripPrivateParams(`${SITE}/?t=1&c=2`, SITE)).toBe(`${SITE}/?t=1&c=2`);
    expect(stripPrivateParams(`${SITE}/joined?status=busy`, SITE)).toBe(`${SITE}/joined?status=busy`);
  });
});

/** Runs the inline boot script against a fake window, as the browser would before the scripts. */
function boot(path: string) {
  const win: Record<string, unknown> = {};
  new Function('window', 'location', ANALYTICS_BOOT_SCRIPT)(win, { origin: SITE, pathname: path });
  const queue = (name: string) => win[name] as unknown[][];
  const beforeSend = (name: string) => queue(name).find((item) => item[0] === 'beforeSend')?.[1] as (e: object) => object;
  return { win, queue, beforeSend };
}

describe('ANALYTICS_BOOT_SCRIPT', () => {
  it('queues a beforeSend for both scripts, as plain arrays like the packages do', () => {
    const { win, queue } = boot('/');
    expect(typeof win.va).toBe('function');
    expect(typeof win.si).toBe('function');
    expect(Array.isArray(queue('vaq')[0])).toBe(true);
    expect(queue('vaq')[0][0]).toBe('beforeSend');
    expect(queue('siq')[0][0]).toBe('beforeSend');
  });

  it('strips private parameters from every event before it leaves', () => {
    const { beforeSend } = boot('/email-preferences');
    for (const name of ['vaq', 'siq']) {
      const send = beforeSend(name);
      expect(send({ type: 'pageview', url: `${SITE}/email-preferences?t=secret` })).toEqual({
        type: 'pageview',
        url: `${SITE}/email-preferences`,
      });
      expect(send({ type: 'vital', url: `${SITE}/joined?c=handle` })).toMatchObject({ url: `${SITE}/joined` });
      const untouched = { type: 'pageview', url: `${SITE}/?utm_source=ig` };
      expect(send(untouched)).toBe(untouched);
      const broken = { type: 'pageview', url: 'http://[' };
      expect(send(broken)).toBe(broken);
    }
  });

  it('keeps an existing queue function, so a second copy changes nothing', () => {
    const win: Record<string, unknown> = { va: () => 'existing' };
    new Function('window', 'location', ANALYTICS_BOOT_SCRIPT)(win, { origin: SITE });
    expect((win.va as () => string)()).toBe('existing');
  });
});

describe('observabilityScripts', () => {
  it('renders nothing outside production', () => {
    expect(observabilityScripts({ NODE_ENV: 'development' })).toEqual([]);
  });

  it('uses the default paths with no Vercel configuration', () => {
    expect(observabilityScripts({ NODE_ENV: 'production' })).toEqual([
      { key: 'analytics', src: '/_vercel/insights/script.js', dataset: { sdkn: '@vercel/analytics/next' } },
      { key: 'speed-insights', src: '/_vercel/speed-insights/script.js', dataset: { sdkn: '@vercel/speed-insights/next' } },
    ]);
  });

  it('follows the base path Vercel sets', () => {
    const [va, si] = observabilityScripts({ NODE_ENV: 'production', NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH: '/abc' });
    expect(va).toMatchObject({ src: '/abc/insights/script.js', dataset: { endpoint: '/abc/insights' } });
    expect(si).toMatchObject({ src: '/abc/speed-insights/script.js', dataset: { endpoint: '/abc/speed-insights/vitals' } });
  });

  it('prefers each product’s client config over the base path', () => {
    const config = JSON.stringify({
      analytics: { scriptSrc: '/5dc6/script.js', viewEndpoint: '5dc6/view', eventEndpoint: '/5dc6/event', sessionEndpoint: '/5dc6/session' },
      speedInsights: { scriptSrc: '/8457/script.js', endpoint: '/8457/vitals', sampleRate: 0.5 },
    });
    const [va, si] = observabilityScripts({
      NODE_ENV: 'production',
      NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH: '/abc',
      NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG: config,
    });
    expect(va).toEqual({
      key: 'analytics',
      src: '/5dc6/script.js',
      dataset: {
        sdkn: '@vercel/analytics/next',
        viewEndpoint: '/5dc6/view',
        eventEndpoint: '/5dc6/event',
        sessionEndpoint: '/5dc6/session',
        endpoint: '/abc/insights',
      },
    });
    expect(si).toEqual({
      key: 'speed-insights',
      src: '/8457/script.js',
      dataset: { sdkn: '@vercel/speed-insights/next', sampleRate: '0.5', endpoint: '/8457/vitals' },
    });
  });

  it('ignores a malformed client config', () => {
    const [va] = observabilityScripts({ NODE_ENV: 'production', NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG: '{oops' });
    expect(va.src).toBe('/_vercel/insights/script.js');
  });
});

describe('dataAttributes', () => {
  it('spells dataset keys as data-* attributes', () => {
    expect(dataAttributes({ sdkn: 'x', viewEndpoint: '/v' })).toEqual({ 'data-sdkn': 'x', 'data-view-endpoint': '/v' });
  });
});
