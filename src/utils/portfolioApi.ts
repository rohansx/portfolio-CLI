/**
 * Visitor and blog view counts, from the /api/visits server function.
 * When counts aren't available (local development, an outage) these return
 * null or 0 so the page can hide them. They never make a number up.
 */

interface Counts {
  visitors?: number;
  views?: Record<string, number>;
}

async function request(method: 'GET' | 'POST', query = ''): Promise<Counts> {
  // The function only runs on Vercel
  if (process.env.NODE_ENV !== 'production') return {};
  try {
    const response = await fetch(`/api/visits${query}`, { method });
    if (!response.ok) throw new Error(`status ${response.status}`);
    return await response.json();
  } catch (error: unknown) {
    console.warn('Counts unavailable:', error);
    return {};
  }
}

let visit: Promise<Counts> | undefined;
let allViews: Promise<Counts> | undefined;

/** Count this visit, once per page load, and get the number of visitors this month. */
export async function countVisitor(): Promise<number | null> {
  visit = visit ?? request('POST');
  return (await visit).visitors ?? null;
}

export async function getAllBlogViewCounts(): Promise<Record<string, number>> {
  allViews = allViews ?? request('GET');
  return (await allViews).views ?? {};
}

export async function getBlogViewCount(postId: string): Promise<number> {
  return (await getAllBlogViewCounts())[postId] ?? 0;
}

export async function incrementBlogViewCount(postId: string): Promise<number> {
  const { views } = await request('POST', `?post=${encodeURIComponent(postId)}`);
  return views?.[postId] ?? 0;
}
