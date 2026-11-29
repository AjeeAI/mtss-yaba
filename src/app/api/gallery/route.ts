import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { sanitizeCursor } from '@/lib/security';
import { DEFAULT_CAMPUS } from '@/lib/gallery';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cursor = sanitizeCursor(searchParams.get('cursor'));
  const category = searchParams.get('category') || 'All';
  const campus = searchParams.get('campus') || 'All';
  const limit = 30;

  try {
    let query = supabase
      .from('gallery_media')
      .select('*')
      .order('created_at', { ascending: false })
      .range(cursor, cursor + limit - 1);

    // Apply campus filter if it's not "All"
    if (campus !== 'All') {
      query = query.eq('campus', campus);
    }

    // Apply category filter if it's not "All"
    if (category !== 'All') {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Transform the data to match what GalleryClientFilter expects
    const images = (data || []).map((media) => ({
      id: media.id,
      src: media.url,
      album: media.album,
      category: media.category,
      campus: media.campus || DEFAULT_CAMPUS,
      alt: media.alt_text || 'MTSS Gallery Media',
      media_type: media.media_type,
    }));

    // Determine the next cursor for infinite scrolling
    const nextCursor = data && data.length === limit ? cursor + limit : null;

    return NextResponse.json({
      images,
      nextCursor,
    });
  } catch (error) {
    console.error("Error fetching gallery media:", error);
    return NextResponse.json({ error: 'Failed to fetch from database' }, { status: 500 });
  }
}
