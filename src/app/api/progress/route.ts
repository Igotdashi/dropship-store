import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, levelId, score, code } = body;

    if (!userId || !levelId) {
      return NextResponse.json({ error: 'Missing userId or levelId' }, { status: 400 });
    }

    // Try Supabase if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('placeholder')) {
      const { supabase } = await import('@/lib/supabase');

      const { data: existing } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('level_id', levelId)
        .single();

      if (existing) {
        await supabase
          .from('user_progress')
          .update({
            status: 'completed',
            score: Math.max(existing.score, score || 100),
            attempts: existing.attempts + 1,
            best_code: code || existing.best_code,
            completed_at: new Date().toISOString(),
          })
          .eq('id', existing.id);
      } else {
        await supabase.from('user_progress').insert({
          user_id: userId,
          level_id: levelId,
          status: 'completed',
          score: score || 100,
          attempts: 1,
          best_code: code || '',
          completed_at: new Date().toISOString(),
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Progress save error:', error);
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('placeholder')) {
      const { supabase } = await import('@/lib/supabase');
      const { data } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId);

      return NextResponse.json({ progress: data || [] });
    }

    return NextResponse.json({ progress: [] });
  } catch (error) {
    console.error('Progress fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
  }
}
