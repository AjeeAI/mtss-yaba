import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isCronAuthorized } from '@/lib/security';

export async function GET(request: Request) {
  // Verify the request is actually coming from Vercel Cron with valid secret
  const authHeader = request.headers.get('authorization');
  if (!isCronAuthorized(authHeader, process.env.CRON_SECRET)) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const cookieStore = await cookies();
    
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { 
            return cookieStore.getAll(); 
          },
          setAll() { 
            // Intentionally left blank: Not needed for a simple ping 
          }
        },
      }
    );

    // A lightweight query to keep the database active
    const { error } = await supabase.from('site_settings').select('id').limit(1);

    if (error && error.code !== 'PGRST116') throw error;

    return NextResponse.json({ success: true, message: 'Database pinged successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
