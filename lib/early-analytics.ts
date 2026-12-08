/**
 * Vercel Web Analytics and Speed Insights, loaded from the page's <head> instead of by React.
 *
 * The React components (@vercel/analytics/next, @vercel/speed-insights/next) inject their scripts
 * only after hydration. On a slow Android phone that's 7-8 s after the page appears, so visitors
 * who left before then were never counted or measured: in the Dec 2026 audit about half of the
 * Facebook-on-Android visitors from Nigeria were invisible, and the speed scores described only
 * the visitors who stayed. Tags in the server-rendered <head> start as soon as the HTML arrives.
 *
 * The script addresses follow the packages' own rules (loadProps in each package), from the same
 * build-time variables Vercel sets, so the scripts load from the same first-party paths.
 */

/** Query parameters that carry something private, by page. They never leave the browser. */
export const PRIVATE_QUERY_PARAMS: Readonly<Record<string, string>> = {
  // The person's email-preferences token.
  '/email-preferences': 't',
  // The signed handle of a held signup (app/joined/page.tsx).
  '/joined': 'c',
};

/** The URL with any private parameter removed (the logic the boot script below runs). */
export function stripPrivateParams(href: string, origin: string): string {
  const url = new URL(href, origin);
  const key = PRIVATE_QUERY_PARAMS[url.pathname];
  if (!key || !url.searchParams.has(key)) return href;
  url.searchParams.delete(key);
  return url.toString();
}

/**
 * Runs inline before the two scripts: sets up their command queues (the same shape the packages
 * use) and registers beforeSend on both, so even the first pageview has private parameters
 * removed. Kept as plain ES5 so it runs in any in-app browser. Tested in lib/early-analytics.test.ts.
 */
export const ANALYTICS_BOOT_SCRIPT = `(function(){var P=${JSON.stringify(PRIVATE_QUERY_PARAMS)};function strip(e){try{var u=new URL(e.url,location.origin),k=Object.prototype.hasOwnProperty.call(P,u.pathname)?P[u.pathname]:null;if(!k||!u.searchParams.has(k))return e;u.searchParams.delete(k);var o={};for(var x in e)o[x]=e[x];o.url=u.toString();return o}catch(_){return e}}function q(n,l){window[n]=window[n]||function(){(window[l]=window[l]||[]).push(Array.prototype.slice.call(arguments))}}q('va','vaq');q('si','siq');window.va('beforeSend',strip);window.si('beforeSend',strip)})();`;

export type ObservabilityScript = { key: string; src: string; dataset: Record<string, string> };

type Env = Record<string, string | undefined>;

const absolute = (url: string) =>
  url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/') ? url : `/${url}`;

function clientConfig(env: Env, product: 'analytics' | 'speedInsights'): Record<string, unknown> {
  const raw = env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    const section = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>)[product] : null;
    return section && typeof section === 'object' ? (section as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

const str = (value: unknown) => (typeof value === 'string' && value ? value : undefined);

/**
 * Vercel sets the two NEXT_PUBLIC_VERCEL_OBSERVABILITY_* variables while it builds a deployment,
 * not in the functions that serve it. Spelled out like this, Next.js writes their values into the
 * build; passing process.env as a whole would read them when a page renders. The homepage is
 * regenerated hourly (revalidate) on a function, so it lost the first-party paths and fell back
 * to /_vercel/insights/*, which ad blockers block more often (Dec 2026).
 */
const BUILD_ENV: Env = {
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH: process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH,
  NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG: process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
};

/**
 * The two script tags, or none outside a production build (the packages load debug scripts from
 * a CDN in development; local work doesn't need them).
 */
export function observabilityScripts(env: Env = BUILD_ENV): ObservabilityScript[] {
  if (env.NODE_ENV !== 'production') return [];
  const basePath = str(env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH);

  const va = clientConfig(env, 'analytics');
  const vaData: Record<string, string> = { sdkn: '@vercel/analytics/next' };
  for (const name of ['viewEndpoint', 'eventEndpoint', 'sessionEndpoint'] as const) {
    const value = str(va[name]);
    if (value) vaData[name] = absolute(value);
  }
  const vaEndpoint = str(va.endpoint) ?? (basePath ? absolute(`${basePath}/insights`) : undefined);
  if (vaEndpoint) vaData.endpoint = vaEndpoint;
  if (str(va.dsn)) vaData.dsn = str(va.dsn)!;
  const vaSrc = str(va.scriptSrc)
    ? absolute(str(va.scriptSrc)!)
    : basePath
      ? absolute(`${basePath}/insights/script.js`)
      : '/_vercel/insights/script.js';

  const si = clientConfig(env, 'speedInsights');
  const siData: Record<string, string> = { sdkn: '@vercel/speed-insights/next' };
  if (typeof si.sampleRate === 'number' || str(si.sampleRate)) siData.sampleRate = String(si.sampleRate);
  if (str(si.dsn)) siData.dsn = str(si.dsn)!;
  const siEndpoint = str(si.endpoint)
    ? absolute(str(si.endpoint)!)
    : basePath
      ? absolute(`${basePath}/speed-insights/vitals`)
      : undefined;
  if (siEndpoint) siData.endpoint = siEndpoint;
  const siSrc = str(si.scriptSrc)
    ? absolute(str(si.scriptSrc)!)
    : str(si.dsn)
      ? 'https://va.vercel-scripts.com/v1/speed-insights/script.js'
      : basePath
        ? absolute(`${basePath}/speed-insights/script.js`)
        : '/_vercel/speed-insights/script.js';

  return [
    { key: 'analytics', src: vaSrc, dataset: vaData },
    { key: 'speed-insights', src: siSrc, dataset: siData },
  ];
}

/** data-* attributes for a script tag, as React props (viewEndpoint -> data-view-endpoint). */
export const dataAttributes = (dataset: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(dataset).map(([key, value]) => [`data-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, value])
  );
