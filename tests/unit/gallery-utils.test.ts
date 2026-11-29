import { describe, it, expect } from 'vitest';
import {
  DEFAULT_CAMPUS,
  GALLERY_CAMPUSES,
  formatUrl,
  getCampusLabel,
  getYouTubeId,
  getYouTubeThumbnail,
} from '@/lib/gallery';

describe('Gallery Utilities', () => {
  describe('formatUrl', () => {
    it('converts .heic and .heif extensions to .jpg', () => {
      expect(formatUrl('https://res.cloudinary.com/demo/image.heic')).toBe(
        'https://res.cloudinary.com/demo/image.jpg'
      );
      expect(formatUrl('https://res.cloudinary.com/demo/image.HEIF')).toBe(
        'https://res.cloudinary.com/demo/image.jpg'
      );
    });

    it('preserves standard image formats', () => {
      expect(formatUrl('https://example.com/photo.jpg')).toBe('https://example.com/photo.jpg');
      expect(formatUrl('https://example.com/photo.png')).toBe('https://example.com/photo.png');
      expect(formatUrl('https://example.com/photo.webp')).toBe('https://example.com/photo.webp');
    });

    it('returns empty string for null or empty input', () => {
      expect(formatUrl('')).toBe('');
      expect(formatUrl(null)).toBe('');
      expect(formatUrl(undefined)).toBe('');
    });
  });

  describe('getYouTubeId', () => {
    it('extracts ID from standard watch URL', () => {
      expect(getYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    });

    it('extracts ID from short youtu.be URL', () => {
      expect(getYouTubeId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    });

    it('extracts ID from embed URL', () => {
      expect(getYouTubeId('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    });

    it('returns null for non-YouTube or invalid URLs', () => {
      expect(getYouTubeId('https://vimeo.com/123456')).toBeNull();
      expect(getYouTubeId('https://example.com')).toBeNull();
      expect(getYouTubeId('')).toBeNull();
      expect(getYouTubeId(null)).toBeNull();
    });
  });

  describe('getYouTubeThumbnail', () => {
    it('generates thumbnail URL when YouTube ID is present', () => {
      expect(getYouTubeThumbnail('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
        'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'
      );
    });

    it('returns null when URL is not a YouTube video', () => {
      expect(getYouTubeThumbnail('https://example.com/image.jpg')).toBeNull();
      expect(getYouTubeThumbnail(null)).toBeNull();
    });
  });

  describe('campus helpers', () => {
    it('includes all three school campuses', () => {
      expect(GALLERY_CAMPUSES.map((c) => c.slug)).toEqual([
        'onike-secondary',
        'prayer-city',
        'yaba-primary',
      ]);
    });

    it('resolves known campus slugs and defaults empty values to Onike Secondary', () => {
      expect(getCampusLabel(DEFAULT_CAMPUS)).toBe('Onike Secondary');
      expect(getCampusLabel('prayer-city')).toBe('Prayer City Nursery & Primary');
      expect(getCampusLabel('yaba-primary')).toBe('Akoka Nursery & Primary');
      expect(getCampusLabel(null)).toBe('Onike Secondary');
      expect(getCampusLabel(undefined)).toBe('Onike Secondary');
    });

    it('falls back to raw slug when an unknown campus value is passed', () => {
      expect(getCampusLabel('other-campus')).toBe('other-campus');
    });
  });
});
