import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { Difficulty } from "../types/dsa.types";

export interface IProblem extends Document {
  title: string;
  link: string;
  difficulty: Difficulty;
  subtopic: Types.ObjectId;
  companyTags: string[];
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProblemSchema: Schema<IProblem> = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    link: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: Object.values(Difficulty),
      required: true,
    },
    subtopic: {
      type: Schema.Types.ObjectId,
      ref: "Subtopic",
      required: true,
      index: true,
    },
    companyTags: {
      type: [String],
      default: [],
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
 * Prevent duplicate problem titles under same subtopic
 */
ProblemSchema.index({ title: 1, subtopic: 1 }, { unique: true });

export const Problem: Model<IProblem> =
  mongoose.models.Problem ||
  mongoose.model<IProblem>("Problem", ProblemSchema);
