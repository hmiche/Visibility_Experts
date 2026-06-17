// Run: node scripts/seed.mjs  (needs MONGODB_URI in .env.local or shell)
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

const Schema = mongoose.Schema;
const BlogPostSchema = new Schema({
  title: String, slug: { type: String, unique: true }, excerpt: String, content: String,
  metaTitle: String, metaDescription: String, featuredImage: String, category: String,
  tags: [String], author: String, status: { type: String, default: 'published' }, publishedAt: Date,
}, { timestamps: true });
const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);

const posts = [
  { title: 'The 47-Point Technical SEO Checklist for 2026', slug: 'technical-seo-checklist', category: 'Technical SEO',
    excerpt: 'A complete, prioritised checklist covering crawlability, indexation, Core Web Vitals and schema.',
    content: `## Why technical SEO still wins\n\nGoogle's crawlers reward sites that load fast, render cleanly, and signal intent with structured data.\n\n## The checklist\n\n- Verify Search Console & submit sitemap\n- Audit robots.txt and noindex tags\n- Fix Core Web Vitals (LCP, INP, CLS)\n- Implement schema for your content type\n- Resolve duplicate content with canonicals\n\n## Wrap up\n\nWork through the list quarterly and rankings compound.` },
  { title: 'How to Actually Improve Your Google Rankings', slug: 'improve-google-rankings', category: 'Strategy',
    excerpt: 'Beyond the basics: the four levers that move rankings for established sites.',
    content: `## The four levers\n\n### 1. Intent alignment\nMatch what searchers actually want.\n\n### 2. Internal linking\nDistribute authority to money pages.\n\n### 3. Content depth\nCover topics comprehensively.\n\n### 4. Earned links\nDigital PR beats spammy outreach.` },
  { title: 'Keyword Research for Small Businesses', slug: 'keyword-research-small-business', category: 'Strategy',
    excerpt: 'A practical approach to finding keywords you can actually rank for, without paying for big tools.',
    content: `## Start with intent\n\nMake a list of every question your customers ask. That's your keyword list.\n\n## Validate with free tools\n\n- Google autocomplete\n- People Also Ask\n- AnswerThePublic\n\n## Pick the winners\n\nLow competition + clear buyer intent = first targets.` },
  { title: 'The Complete Local SEO Guide', slug: 'local-seo-guide', category: 'Local SEO',
    excerpt: 'Rank in the local 3-pack with the right Google Business Profile and citation strategy.',
    content: `## Google Business Profile\n\nFill every field. Add photos weekly. Reply to every review.\n\n## Citations\n\nNAP consistency across directories beats volume.\n\n## Reviews\n\nAsk happy customers within 24 hours of service.` },
  { title: 'How to Run an SEO Audit (Free Template)', slug: 'seo-audit-checklist', category: 'Technical SEO',
    excerpt: 'A repeatable SEO audit you can run on any site in under 2 hours.',
    content: `## The 5-pillar audit\n\n### Crawl\nUse Screaming Frog free up to 500 URLs.\n\n### Index coverage\nSearch Console > Pages.\n\n### On-page\nTitles, H1s, internal links.\n\n### Backlinks\nAhrefs or Majestic free tier.\n\n### Performance\nPageSpeed Insights + CrUX.` },
  { title: 'Content Strategy for Organic Traffic', slug: 'content-strategy-organic-traffic', category: 'Content',
    excerpt: 'A topic-cluster approach that compounds traffic month over month.',
    content: `## Pick one pillar\n\nA pillar topic is the umbrella subject your business wants to own.\n\n## Plan 12 cluster posts\n\nEach answers a specific question and links back to the pillar.\n\n## Publish weekly\n\nConsistency beats volume.` },
];

const run = async () => {
  if (!process.env.MONGODB_URI) { console.error('Set MONGODB_URI in env'); process.exit(1); }
  await mongoose.connect(process.env.MONGODB_URI);
  for (const p of posts) {
    await BlogPost.updateOne({ slug: p.slug }, { $set: { ...p, publishedAt: new Date(), author: 'WebsiteSEOPro' } }, { upsert: true });
    console.log('seeded', p.slug);
  }
  await mongoose.disconnect();
};
run().catch(e => { console.error(e); process.exit(1); });
