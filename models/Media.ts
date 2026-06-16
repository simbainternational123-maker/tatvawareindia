import mongoose, { Schema, model } from "mongoose";
import type { IMedia } from "@/types";

const MediaSchema = new Schema<IMedia>(
  {
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    type: { type: String, enum: ["image", "video", "document"], default: "image" },
    size: { type: Number, required: true },
    width: { type: Number },
    height: { type: Number },
    alt: { type: String, default: "" },
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

MediaSchema.index({ type: 1, createdAt: -1 });
MediaSchema.index({ uploadedBy: 1 });

export const MediaModel =
  (mongoose.models.Media as mongoose.Model<IMedia>) ?? model<IMedia>("Media", MediaSchema);
