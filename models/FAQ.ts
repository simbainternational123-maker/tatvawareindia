import mongoose, { Schema, model } from "mongoose";
import type { IFAQ } from "@/types";

const FAQSchema = new Schema<IFAQ>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    category: { type: String, default: "General" },
    order: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "published"], default: "published" },
  },
  { timestamps: true }
);

FAQSchema.index({ status: 1, order: 1 });

export const FAQModel =
  (mongoose.models.FAQ as mongoose.Model<IFAQ>) ?? model<IFAQ>("FAQ", FAQSchema);
