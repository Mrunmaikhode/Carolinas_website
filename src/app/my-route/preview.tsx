import { NextResponse } from 'next/server';
import { getPayload } from 'payload';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

  const payload = await getPayload();
  const blog = await payload.findByID({
    collection: 'addblog',
    id,
  });

  if (!blog) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });

  return NextResponse.json(blog);
}
