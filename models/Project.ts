import mongoose, { Schema, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    externalId: { type: String, required: true, unique: true },
    title: String,
    description: String,
    longDescription: String,
    thumbnail: String,
    category: String,
    technologies: [String],
    githubUrl: String,
    liveUrl: String,
    featured: Boolean,
    year: Number,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ProjectModel =
  models.Project || mongoose.model("Project", ProjectSchema);
