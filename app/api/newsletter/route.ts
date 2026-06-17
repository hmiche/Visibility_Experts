import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Newsletter from '@/models/NewsletterSubscriber';
import { newsletterSchema } from '@/lib/validators';

export async function POST(req: Request) {
  try {
    const body = newsletterSchema.parse(await req.json());
    await dbConnect();
    await Newsletter.updateOne(
      { email: body.email.toLowerCase() },
      { $set: { consent: body.consent, source: body.source || 'site' }, $setOnInsert: { subscribedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Invalid' }, { status: 400 });
  }
}
