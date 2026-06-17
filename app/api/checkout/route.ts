import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { stripe } from '@/lib/stripe';
import { bookingSchema, PACKAGES } from '@/lib/validators';
import { SITE } from '@/lib/seo';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bookingSchema.parse(body);
    const pkg = PACKAGES[parsed.packageType];
    await dbConnect();
    const booking = await Booking.create({
      ...parsed,
      durationMinutes: pkg.minutes,
      price: pkg.priceCents,
      currency: 'USD',
      status: 'pending_payment',
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: parsed.email,
      line_items: [{
        price_data: {
          currency: 'usd',
          unit_amount: pkg.priceCents,
          product_data: { name: pkg.name, description: `${pkg.duration} SEO consultation` },
        },
        quantity: 1,
      }],
      metadata: { bookingId: String(booking._id) },
      success_url: `${SITE.url}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${SITE.url}/payment/cancel`,
    });

    booking.stripeSessionId = session.id;
    await booking.save();
    return NextResponse.json({ url: session.url });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e?.message || 'Failed to start checkout' }, { status: 400 });
  }
}
