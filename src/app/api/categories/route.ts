import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const campus = searchParams.get('campus') || 'All';

  try {
    // Fetch unique categories from Supabase (optionally scoped by campus)
    let query = supabase
      .from('gallery_media')
      .select('category');

    if (campus !== 'All') {
      query = query.eq('campus', campus);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Extract unique category names
    const uniqueCategories = Array.from(new Set(data.map(item => item.category).filter(Boolean)));
    
    // Ensure "All" is always the first option
    const categories = ["All", ...uniqueCategories.filter(cat => cat !== "All")];

    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ categories: ["All"] });
  }
}