/**
 * Security and sanitization utilities for MTSS portal.
 */

/**
 * Escapes characters that can trigger HTML injection / XSS in HTML contexts (such as emails or raw HTML views).
 */
export function escapeHtml(str: string | null | undefined): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Validates whether a given string is a safe HTTP/HTTPS URL.
 */
export function isValidHttpUrl(string: string | null | undefined): boolean {
  if (!string) return false;
  try {
    const url = new URL(string.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Parses and sanitizes a pagination cursor parameter, preventing NaN or negative numbers.
 */
export function sanitizeCursor(cursorParam: string | null | undefined): number {
  if (!cursorParam) return 0;
  const parsed = parseInt(cursorParam, 10);
  return isNaN(parsed) || parsed < 0 ? 0 : parsed;
}

/**
 * Verifies if an incoming cron request authorization header matches the configured CRON_SECRET.
 * Protects against unset CRON_SECRET bypass (Bearer undefined).
 */
export function isCronAuthorized(
  authHeader: string | null | undefined,
  cronSecret: string | null | undefined
): boolean {
  if (!cronSecret || cronSecret.trim() === '') {
    return false;
  }
  return authHeader === `Bearer ${cronSecret}`;
}
