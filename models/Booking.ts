import mongoose, { Schema, models, model } from 'mongoose';
const BookingSchema = new Schema({
  fullName: { type: String, required: true },
  email:    { type: String, required: true, index: true },
  websiteUrl: { type: String, required: true },
  businessType: { type: String, required: true },
  mainProblem: { type: String, required: true },
  packageType: { type: String, enum: ['30min','1hour','2hours'], required: true },
  durationMinutes: Number,
  price: Number,
  currency: { type: String, default: 'USD' },
  preferredDate: String,
  preferredTime: String,
  status: { type: String, enum: ['pending_payment','paid','completed','canceled'], default: 'pending_payment', index: true },
  stripeSessionId: { type: String, index: true },
  stripePaymentIntentId: String,
  meetingLink: String,
  notes: String,
}, { timestamps: true });
export default models.Booking || model('Booking', BookingSchema);
