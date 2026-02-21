import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { ProblemStatus } from "../types/dsa.types";

export interface IUserProblemProgress extends Document {
  user: Types.ObjectId;
  problem: Types.ObjectId;
  status: ProblemStatus;
  revision: boolean;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserProblemProgressSchema: Schema<IUserProblemProgress> = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    problem: {
      type: Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: Object.values(ProblemStatus),
      default: ProblemStatus.NOT_STARTED,
    },
    revision: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Prevent duplicate progress records per user per problem
 */
UserProblemProgressSchema.index(
  { user: 1, problem: 1 },
  { unique: true }
);

export const UserProblemProgress: Model<IUserProblemProgress> =
  mongoose.models.UserProblemProgress ||
  mongoose.model<IUserProblemProgress>(
    "UserProblemProgress",
    UserProblemProgressSchema
  );
