import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const isAuth = await isAdminAuthenticated();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { posts } = db.getPosts({ status: 'all', limit: 200 });
    const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);

    return NextResponse.json(
      {
        totalViews,
        posts: posts.map((p) => ({
          id: p.id,
          slug: p.slug,
          views: p.views || 0,
        })),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json({ error: 'Failed to fetch views' }, { status: 500 });
  }
}

export async function POST() {
  try {
    const isAuth = await isAdminAuthenticated();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const resetCount = db.resetAllViews();
    revalidatePath('/admin');
    revalidatePath('/admin/posts');
    revalidatePath('/');

    return NextResponse.json({
      success: true,
      resetCount,
      totalViews: 0,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to reset views' }, { status: 500 });
  }
}
