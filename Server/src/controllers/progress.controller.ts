import { Request, Response, NextFunction } from "express";
import { UserProblemProgress } from "../models/userProblemProgress.model";
import { ProblemStatus } from "../types/dsa.types";

/**
 * Update Problem Status
 * PATCH /api/dsa/problems/:problemId/status
 */
export const updateProblemStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { problemId } = req.params;
    const { status } = req.body;

    // 🔥 TEMPORARY: Hardcode user until auth middleware is added
    const userId = "TEMP_USER_ID"; // Replace with real user later

    if (!Object.values(ProblemStatus).includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const progress = await UserProblemProgress.findOneAndUpdate(
      { user: userId, problem: problemId },
      { status },
      { upsert: true, new: true }
    );

    return res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};
