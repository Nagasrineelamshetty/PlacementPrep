import mongoose, { Schema, Document, Model } from "mongoose";
import { SheetType } from "../types/dsa.types";

export interface ITopic extends Document {
  name: string;
  description?: string;
  sheetType: SheetType;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const TopicSchema: Schema<ITopic> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    sheetType: {
      type: String,
      enum: Object.values(SheetType),
      required: true,
    },
    orderIndex: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Compound Unique Index
 * Prevent duplicate topics under same sheetType
 */
TopicSchema.index({ name: 1, sheetType: 1 }, { unique: true });

export const Topic: Model<ITopic> =
  mongoose.models.Topic || mongoose.model<ITopic>("Topic", TopicSchema);
