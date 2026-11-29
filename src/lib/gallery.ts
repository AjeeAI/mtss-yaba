import { ALL_CAMPUSES } from '@/config/campuses';

export const DEFAULT_CAMPUS = 'onike-secondary';

export const GALLERY_CAMPUSES = ALL_CAMPUSES.map((campus) => ({
  slug: campus.slug,
  label: campus.shortName,
  title: campus.campusTitle,
}));

/**
 * Returns the human-readable short campus name for a stored campus slug.
 */
export function getCampusLabel(campusSlug: string | null | undefined): string {
  const slug = campusSlug || DEFAULT_CAMPUS;
  const match = GALLERY_CAMPUSES.find((campus) => campus.slug === slug);
  return match ? match.label : slug;
}

/**
 * Formats image URLs, converting HEIC/HEIF extensions to web-safe JPGs.
 */
export function formatUrl(url: string | null | undefined): string {
  if (!url) return '';
  return url.replace(/\.(heic|heif)$/i, '.jpg');
}

/**
 * Extracts the 11-character YouTube video ID from various YouTube URL formats.
 */
export function getYouTubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

/**
 * Generates high quality YouTube thumbnail URL from a video link.
 */
export function getYouTubeThumbnail(url: string | null | undefined): string | null {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}
