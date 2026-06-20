import mongoose, { Schema, models } from "mongoose";

const SkillSchema = new Schema(
  {
    name: { type: String, required: true },
    category: String,
    proficiency: Number,
    icon: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const SkillModel = models.Skill || mongoose.model("Skill", SkillSchema);
