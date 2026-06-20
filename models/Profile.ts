import mongoose, { Schema, models } from "mongoose";

const ProfileSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const ProfileModel =
  models.Profile || mongoose.model("Profile", ProfileSchema);
