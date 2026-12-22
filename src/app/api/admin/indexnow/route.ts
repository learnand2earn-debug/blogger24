import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';

const INDEXNOW_KEY = 'ubaidblogs2026indexnowkey98a7c4e1';

/**
 * Pings IndexNow (Bing, Yandex, DuckDuckGo, Seznam, Naver) with all published URLs
 * for rapid discovery and off-page indexing signals.
 */
export async function POST() {
  try {
    const isAuth = await isAdminAuthenticated();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ubaidblogs.site').replace(/\/+$/, '');
    const host = new URL(baseUrl).host;
    const { posts } = db.getPosts({ status: 'published', limit: 200 });

    const urlList = [
      baseUrl,
      `${baseUrl}/categories`,
      `${baseUrl}/about`,
      ...posts.map((p) => `${baseUrl}/post/${p.slug}`),
    ];

    const payload = {
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${baseUrl}/${INDEXNOW_KEY}.txt`,
      urlList,
    };

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: res.ok,
      status: res.status,
      submittedCount: urlList.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit URLs to IndexNow' },
      { status: 500 }
    );
  }
}
