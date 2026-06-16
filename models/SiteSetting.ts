import mongoose, { Schema, model } from "mongoose";
import type { ISiteSetting } from "@/types";

const SiteSettingSchema = new Schema<ISiteSetting>(
  {
    key: { type: String, required: true, unique: true, trim: true },
    value: { type: Schema.Types.Mixed },
    group: {
      type: String,
      enum: ["general", "contact", "social", "seo", "appearance"],
      default: "general",
    },
    label: { type: String, required: true },
    type: {
      type: String,
      enum: ["text", "textarea", "image", "json", "boolean", "number"],
      default: "text",
    },
  },
  { timestamps: true }
);

SiteSettingSchema.index({ key: 1 });
SiteSettingSchema.index({ group: 1 });

export const SiteSettingModel =
  (mongoose.models.SiteSetting as mongoose.Model<ISiteSetting>) ??
  model<ISiteSetting>("SiteSetting", SiteSettingSchema);
