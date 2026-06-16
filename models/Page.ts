import mongoose, { Schema, model } from "mongoose";
import type { IPage } from "@/types";

const SectionSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["hero", "about", "products", "services", "testimonials", "faq", "cta", "richtext", "contact", "gallery"],
      required: true,
    },
    order: { type: Number, default: 0 },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: true }
);

const SeoSchema = new Schema(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    keywords: { type: [String], default: [] },
    ogImage: { type: String },
  },
  { _id: false }
);

const PageSchema = new Schema<IPage>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sections: { type: [SectionSchema], default: [] },
    seo: { type: SeoSchema, default: {} },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
  },
  { timestamps: true }
);

PageSchema.index({ slug: 1 });
PageSchema.index({ status: 1 });

export const PageModel =
  (mongoose.models.Page as mongoose.Model<IPage>) ?? model<IPage>("Page", PageSchema);
