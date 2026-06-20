import mongoose, { Schema, models } from "mongoose";

const BlogPostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: String,
    date: String,
    excerpt: String,
    coverImage: String,
    tags: [String],
    content: String,
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const BlogPostModel =
  models.BlogPost || mongoose.model("BlogPost", BlogPostSchema);
