import { Request, Response, NextFunction } from "express";
import { Topic } from "../models/topic.model";
import { SheetType } from "../types/dsa.types";

export const getTopics = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sheetType } = req.query;

    if (!sheetType || !Object.values(SheetType).includes(sheetType as SheetType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing sheetType",
      });
    }

    const topics = await Topic.find({ sheetType })
      .sort({ orderIndex: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: topics.length,
      data: topics,
    });
  } catch (error) {
    next(error);
  }
};
