import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { getAdminSession } from '@/lib/auth';

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  await dbConnect();
  const q: any = {}; if (status) q.status = status;
  const items = await Booking.find(q).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items });
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, meetingLink, status, notes } = await req.json();
  await dbConnect();
  const update: any = {};
  if (meetingLink !== undefined) update.meetingLink = meetingLink;
  if (status) update.status = status;
  if (notes !== undefined) update.notes = notes;
  const updated = await Booking.findByIdAndUpdate(id, update, { new: true });
  return NextResponse.json({ item: updated });
}
