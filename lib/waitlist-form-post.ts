import { mediaType, readBoundedBytes, RequestInputError } from '@/lib/request-json';

/**
 * The waitlist form as plain HTML, for the seconds before its JavaScript has loaded.
 *
 * On a slow Android phone the page is drawn 3-5 s before React takes over the form (Dec 2026
 * audit: paint at 2.7-4.7 s, form ready at 7.3-8.4 s on a low-end profile). Before this, a tap
 * on Join in that gap made the browser send the form as a GET to the page itself: the signup
 * was lost, the fields were emptied, and the name and email sat in the URL. The form now posts
 * to /api/waitlist instead, and this module turns that post into the same body the JavaScript
 * form sends, so one code path decides. Without JavaScript there is no Cloudflare token, so
 * these signups are always held for approval, like any other signup without one.
 */

export const FORM_MEDIA_TYPE = 'application/x-www-form-urlencoded';

/** The reason logged and shown in Slack for a signup sent before the page's JavaScript ran. */
export const NO_JS_CHECK = 'no-js';

export const isFormPost = (request: Request) => mediaType(request) === FORM_MEDIA_TYPE;

/**
 * Only our own pages may post the form. A JSON post can't be sent cross-site without CORS, but a
 * plain form can, so without this any site could sign someone else's address up (held for
 * approval, but still a Slack ping each). Browsers send Origin with every form POST; Fetch
 * Metadata is the fallback where Origin is missing.
 */
export function isSameOriginPost(request: Request): boolean {
  const own = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  if (origin && origin !== 'null') return origin === own;
  const site = request.headers.get('sec-fetch-site');
  if (site) return site === 'same-origin';
  const referer = request.headers.get('referer');
  try {
    return referer ? new URL(referer).origin === own : false;
  } catch {
    return false;
  }
}

/**
 * The campaign tags of the page the form was on, read from the Referer header (our
 * Referrer-Policy sends the full URL to our own origin). The JavaScript form reads the same tags
 * from the address bar. Only the four utm_ fields are taken; campaignColumns() validates them.
 */
export function attributionFromReferer(referer: string | null, ownOrigin: string) {
  if (!referer) return undefined;
  let url: URL;
  try {
    url = new URL(referer);
  } catch {
    return undefined;
  }
  if (url.origin !== ownOrigin || !url.searchParams.has('utm_source')) return undefined;
  return {
    source: url.searchParams.get('utm_source'),
    medium: url.searchParams.get('utm_medium'),
    campaign: url.searchParams.get('utm_campaign'),
    content: url.searchParams.get('utm_content'),
  };
}

/** One value of a form field. A field sent twice is refused rather than guessed at. */
function single(form: URLSearchParams, name: string): string | undefined {
  const values = form.getAll(name);
  if (values.length > 1) throw new RequestInputError('Invalid input data');
  return values[0];
}

/** The form post as the body the JavaScript form would have sent. */
export async function readFormSignup(request: Request, maxBytes = 4096): Promise<Record<string, unknown>> {
  const bytes = await readBoundedBytes(request, maxBytes);
  let text: string;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new RequestInputError('Invalid input data');
  }
  const form = new URLSearchParams(text);
  return {
    fullName: single(form, 'firstName') ?? '',
    email: single(form, 'email') ?? '',
    profession: single(form, 'profession') ?? null,
    extra_info: single(form, 'extra_info') ?? '',
    turnstileToken: null,
    check: NO_JS_CHECK,
    attribution: attributionFromReferer(request.headers.get('referer'), new URL(request.url).origin),
  };
}

/**
 * The handle of a held signup (`<id>.<expiry>.<signature>`, lib/signing.ts), checked for shape only.
 * /joined uses it to run Cloudflare's check and confirm the signup; the confirm route verifies it.
 */
const HANDLE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.\d{1,15}\.[A-Za-z0-9_-]{16,128}$/i;
export const isConfirmHandle = (value: unknown): value is string => typeof value === 'string' && HANDLE.test(value);

/**
 * Where a plain form post goes next, by the status the JSON answer would have had. A held signup
 * carries its handle, so /joined can run the check the form couldn't and approve it.
 * Never a name or an email: only the outcome and that opaque, 10-minute handle.
 */
export function formResultPath(status: number, confirm?: unknown): string {
  if (status >= 200 && status < 300) return isConfirmHandle(confirm) ? `/joined?c=${confirm}` : '/joined';
  if (status === 429) return '/joined?status=busy';
  if (status >= 400 && status < 500) return '/joined?status=invalid';
  return '/joined?status=failed';
}
