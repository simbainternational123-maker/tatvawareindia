import mongoose, { Schema, model } from "mongoose";
import type { IProduct } from "@/types";

const SpecSchema = new Schema(
  { label: String, value: String },
  { _id: false }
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

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    shortDescription: { type: String, required: true, maxlength: 300 },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    specifications: { type: [SpecSchema], default: [] },
    features: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    customizable: { type: Boolean, default: true },
    inStock: { type: Boolean, default: true },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    seo: { type: SeoSchema, default: {} },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ slug: 1 });
ProductSchema.index({ category: 1, status: 1 });
ProductSchema.index({ status: 1, order: 1 });

export const ProductModel =
  (mongoose.models.Product as mongoose.Model<IProduct>) ??
  model<IProduct>("Product", ProductSchema);
