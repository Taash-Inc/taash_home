/**
 * The version of the Terms and the Privacy Policy, shown on both pages. The app records which
 * version a person agreed to, so change it whenever the meaning of either page changes: the day
 * of the change, with ".2" added for a second change on the same day.
 */
export const LEGAL_VERSION = '2026-12-23.2';

const VERSION = /^(\d{4})-(\d{2})-(\d{2})(?:\.\d+)?$/;

/** "23 December 2026" for "2026-12-23": worked out from the version, so the two can't disagree. */
export function legalDate(version: string): string {
  const match = VERSION.exec(version);
  if (!match) throw new Error(`Not a legal version: ${version}`);
  const [, year, month, day] = match.map(Number);
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day))
  );
}
