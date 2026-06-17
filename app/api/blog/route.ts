import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import { getAdminSession } from '@/lib/auth';
import { blogPostSchema } from '@/lib/validators';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const items = await BlogPost.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = blogPostSchema.parse(await req.json());
  await dbConnect();
  const created = await BlogPost.create({
    ...body,
    publishedAt: body.status === 'published' ? new Date() : undefined,
  });
  return NextResponse.json({ item: created });
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, ...rest } = await req.json();
  const body = blogPostSchema.partial().parse(rest);
  await dbConnect();
  const current = await BlogPost.findById(id);
  if (!current) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  Object.assign(current, body);
  if (body.status === 'published' && !current.publishedAt) current.publishedAt = new Date();
  await current.save();
  return NextResponse.json({ item: current });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await req.json();
  await dbConnect();
  await BlogPost.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
