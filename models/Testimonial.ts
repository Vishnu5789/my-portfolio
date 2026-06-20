import mongoose, { Schema, models } from "mongoose";

const TestimonialSchema = new Schema(
  {
    externalId: { type: String, required: true, unique: true },
    name: String,
    role: String,
    company: String,
    photo: String,
    quote: String,
    rating: Number,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const TestimonialModel =
  models.Testimonial || mongoose.model("Testimonial", TestimonialSchema);
