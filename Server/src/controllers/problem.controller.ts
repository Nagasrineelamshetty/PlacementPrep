import { Request, Response, NextFunction } from "express";
import { Problem } from "../models/problem.model";

/**
 * GET Problems by Subtopic
 * GET /api/dsa/subtopics/:subtopicId/problems
 */
export const getProblemsBySubtopic = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subtopicId } = req.params;

    if (!subtopicId) {
      return res.status(400).json({
        success: false,
        message: "Subtopic ID is required",
      });
    }

    const problems = await Problem.find({ subtopic: subtopicId })
      .sort({ orderIndex: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    next(error);
  }
};
