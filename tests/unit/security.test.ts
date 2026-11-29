import { describe, it, expect } from 'vitest';
import { escapeHtml, isValidHttpUrl, sanitizeCursor, isCronAuthorized } from '@/lib/security';

describe('Security Utilities', () => {
  describe('escapeHtml', () => {
    it('escapes dangerous HTML characters', () => {
      const malicious = '<script>alert("xss")</script> & \'hello\'';
      const safe = escapeHtml(malicious);
      expect(safe).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#039;hello&#039;');
      expect(safe).not.toContain('<');
      expect(safe).not.toContain('>');
      expect(safe).not.toContain('"');
      expect(safe).not.toContain("'");
    });

    it('handles empty, null, or undefined strings safely', () => {
      expect(escapeHtml('')).toBe('');
      expect(escapeHtml(null)).toBe('');
      expect(escapeHtml(undefined)).toBe('');
    });

    it('preserves clean alphanumeric text', () => {
      expect(escapeHtml('John Doe 123')).toBe('John Doe 123');
    });
  });

  describe('isValidHttpUrl', () => {
    it('accepts valid http and https URLs', () => {
      expect(isValidHttpUrl('https://example.com/image.jpg')).toBe(true);
      expect(isValidHttpUrl('http://example.com')).toBe(true);
      expect(isValidHttpUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(true);
    });

    it('rejects dangerous protocols like javascript: or data:', () => {
      expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
      expect(isValidHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
      expect(isValidHttpUrl('file:///etc/passwd')).toBe(false);
      expect(isValidHttpUrl('not a url')).toBe(false);
      expect(isValidHttpUrl('')).toBe(false);
      expect(isValidHttpUrl(null)).toBe(false);
    });
  });

  describe('sanitizeCursor', () => {
    it('parses valid numeric strings', () => {
      expect(sanitizeCursor('0')).toBe(0);
      expect(sanitizeCursor('30')).toBe(30);
      expect(sanitizeCursor('120')).toBe(120);
    });

    it('defaults to 0 on invalid, negative, or missing inputs', () => {
      expect(sanitizeCursor(null)).toBe(0);
      expect(sanitizeCursor(undefined)).toBe(0);
      expect(sanitizeCursor('')).toBe(0);
      expect(sanitizeCursor('abc')).toBe(0);
      expect(sanitizeCursor('-5')).toBe(0);
      expect(sanitizeCursor('NaN')).toBe(0);
    });
  });

  describe('isCronAuthorized', () => {
    it('authorizes when token matches secret', () => {
      expect(isCronAuthorized('Bearer secret123', 'secret123')).toBe(true);
    });

    it('rejects when token is incorrect', () => {
      expect(isCronAuthorized('Bearer wrong', 'secret123')).toBe(false);
      expect(isCronAuthorized('Basic secret123', 'secret123')).toBe(false);
    });

    it('rejects when CRON_SECRET is undefined or empty to prevent Bearer undefined bypass', () => {
      expect(isCronAuthorized('Bearer undefined', undefined)).toBe(false);
      expect(isCronAuthorized('Bearer undefined', '')).toBe(false);
      expect(isCronAuthorized(null, undefined)).toBe(false);
    });
  });
});
