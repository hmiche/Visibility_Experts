import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { dbConnect } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { PACKAGES } from '@/lib/validators';
import { sendClientConfirmation, sendAdminNotification } from '@/lib/email';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const sig = headers().get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 });
  const raw = await req.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return NextResponse.json({ error: `Invalid signature: ${err.message}` }, { status: 400 });
  }

  await dbConnect();
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any;
    const bookingId = session.metadata?.bookingId;
    if (bookingId) {
      const booking = await Booking.findById(bookingId);
      if (booking) {
        booking.status = 'paid';
        booking.stripePaymentIntentId = session.payment_intent;
        await booking.save();
        const pkg = PACKAGES[booking.packageType as keyof typeof PACKAGES];
        try {
          await sendClientConfirmation({
            to: booking.email, name: booking.fullName, packageName: pkg.name, duration: pkg.duration,
            date: booking.preferredDate, time: booking.preferredTime, meetingLink: booking.meetingLink,
          });
          await sendAdminNotification({
            name: booking.fullName, email: booking.email, websiteUrl: booking.websiteUrl,
            mainProblem: booking.mainProblem, packageName: pkg.name,
            preferredDate: booking.preferredDate, preferredTime: booking.preferredTime, sessionId: session.id,
          });
        } catch (e) { console.error('Email error', e); }
      }
    }
  }
  if (event.type === 'checkout.session.expired' || event.type === 'payment_intent.payment_failed') {
    const obj = event.data.object as any;
    const bookingId = obj?.metadata?.bookingId;
    if (bookingId) await Booking.findByIdAndUpdate(bookingId, { status: 'canceled' });
  }
  return NextResponse.json({ received: true });
}
