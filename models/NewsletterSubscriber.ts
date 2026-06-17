import { Schema, models, model } from 'mongoose';
const NewsletterSchema = new Schema({
  email: { type: String, required: true, unique: true, index: true },
  consent: { type: Boolean, default: false },
  source: { type: String, default: 'booking_modal' },
  benefitClaimed: { type: String, default: 'seo-checklist' },
  subscribedAt: { type: Date, default: Date.now },
}, { timestamps: true });
export default models.NewsletterSubscriber || model('NewsletterSubscriber', NewsletterSchema);
