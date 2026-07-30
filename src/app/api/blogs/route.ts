import { NextResponse } from 'next/server';
import { fetchDevToArticles } from '@/lib/devto';

export async function GET() {
  try {
    const blogs = await fetchDevToArticles();
    return NextResponse.json(blogs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
