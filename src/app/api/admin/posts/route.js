import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getAllPosts, createPost, generateSlug, estimateReadTime } from '@/lib/blog-store';

export async function GET(req) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  let posts = getAllPosts();
  const status = searchParams.get('status');
  const category = searchParams.get('category');
  const search = searchParams.get('search')?.toLowerCase();
  if (status && status !== 'all') posts = posts.filter(p => p.status === status);
  if (category && category !== 'all') posts = posts.filter(p => p.category === category);
  if (search) posts = posts.filter(p => p.title.toLowerCase().includes(search) || p.tags?.some(t => t.toLowerCase().includes(search)));
  return NextResponse.json({ posts, total: posts.length });
}

export async function POST(req) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const { title, excerpt, content, category, tags, status, featured, seoTitle, seoDescription, author } = body;
  if (!title || !content || !category) return NextResponse.json({ error: 'Title, content and category required' }, { status: 400 });
  const slug = body.slug || generateSlug(title);
  const post = createPost({ title, slug, excerpt: excerpt || content.replace(/#+.*\n/g, '').slice(0, 160), content, category, tags: Array.isArray(tags) ? tags : (tags||'').split(',').map(t => t.trim()).filter(Boolean), status: status || 'draft', featured: !!featured, seoTitle: seoTitle || title, seoDescription: seoDescription || excerpt, author: author || 'Admin', readTime: estimateReadTime(content) });
  return NextResponse.json({ post }, { status: 201 });
}
