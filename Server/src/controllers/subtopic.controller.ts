import { Request, Response, NextFunction } from "express";
import { Subtopic } from "../models/subtopic.model";

export const getSubtopicsByTopic = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { topicId } = req.params;

    if (!topicId) {
      return res.status(400).json({
        success: false,
        message: "Topic ID is required",
      });
    }

    const subtopics = await Subtopic.find({ topic: topicId })
      .sort({ orderIndex: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: subtopics.length,
      data: subtopics,
    });
  } catch (error) {
    next(error);
  }
};
