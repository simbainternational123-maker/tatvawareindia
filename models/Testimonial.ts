import mongoose, { Schema, model } from "mongoose";
import type { ITestimonial } from "@/types";

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String },
    role: { type: String },
    avatar: { type: String },
    content: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    status: { type: String, enum: ["draft", "published"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

TestimonialSchema.index({ status: 1, order: 1 });

export const TestimonialModel =
  (mongoose.models.Testimonial as mongoose.Model<ITestimonial>) ??
  model<ITestimonial>("Testimonial", TestimonialSchema);
