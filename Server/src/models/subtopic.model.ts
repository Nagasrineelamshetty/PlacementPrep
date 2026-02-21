import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ISubtopic extends Document {
  name: string;
  topic: Types.ObjectId;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const SubtopicSchema: Schema<ISubtopic> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    topic: {
      type: Schema.Types.ObjectId,
      ref: "Topic",
      required: true,
      index: true,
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
 * Subtopic name must be unique within a Topic
 */
SubtopicSchema.index({ name: 1, topic: 1 }, { unique: true });

export const Subtopic: Model<ISubtopic> =
  mongoose.models.Subtopic ||
  mongoose.model<ISubtopic>("Subtopic", SubtopicSchema);
