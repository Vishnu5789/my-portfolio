import mongoose, { Schema, models } from "mongoose";

const ExperienceSchema = new Schema(
  {
    externalId: { type: String, required: true, unique: true },
    company: String,
    role: String,
    location: String,
    startDate: String,
    endDate: { type: String, default: null },
    current: Boolean,
    description: String,
    responsibilities: [String],
    technologies: [String],
    logo: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ExperienceModel =
  models.Experience || mongoose.model("Experience", ExperienceSchema);
