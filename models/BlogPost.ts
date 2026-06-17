import { Schema, models, model } from 'mongoose';
const BlogPostSchema = new Schema({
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
export default models.BlogPost || model('BlogPost', BlogPostSchema);
