// Run: node scripts/init-db.mjs  (needs MONGODB_URI in .env.local or shell)
import fs from 'fs';
import path from 'path';

// Manually parse .env.local if present to avoid external dependency on 'dotenv'
try {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, 'utf-8');
    for (const line of envFile.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const index = trimmed.indexOf('=');
      if (index === -1) continue;
      const key = trimmed.slice(0, index).trim();
      let value = trimmed.slice(index + 1).trim();
      if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
      else if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
      process.env[key] = value;
    }
  }
} catch (e) {
  console.warn('Error reading .env.local file:', e);
}
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI in your environment variables or .env.local file');
  process.exit(1);
}

// 1. Define Schemas Inline (so raw node can run this script directly)
const BlogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug:  { type: String, required: true, unique: true, index: true },
  excerpt: String,
  content: { type: String, required: true },
  metaTitle: String,
  metaDescription: String,
  featuredImage: String,
  category: { type: String, index: true },
  tags: [String],
  author: { type: String, default: 'WebsiteSEOPro' },
  status: { type: String, enum: ['draft','published'], default: 'draft', index: true },
  publishedAt: Date,
}, { timestamps: true });

const BookingSchema = new mongoose.Schema({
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

const NewsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  consent: { type: Boolean, default: false },
  source: { type: String, default: 'booking_modal' },
  benefitClaimed: { type: String, default: 'seo-checklist' },
  subscribedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// 2. Initialize Models
const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);
const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
const NewsletterSubscriber = mongoose.models.NewsletterSubscriber || mongoose.model('NewsletterSubscriber', NewsletterSchema);

async function main() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected successfully!');

  const models = [
    { name: 'BlogPost', model: BlogPost },
    { name: 'Booking', model: Booking },
    { name: 'NewsletterSubscriber', model: NewsletterSubscriber }
  ];

  for (const item of models) {
    console.log(`Creating/verifying collection and indexes for: "${item.name}"...`);
    // Mongoose's createCollection() is "create if not exists" and builds defined indexes
    await item.model.createCollection();
    console.log(`Successfully initialized "${item.name}".`);
  }

  console.log('\nAll collections and indexes have been initialized successfully!');
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Initialization failed:', err);
  process.exit(1);
});
