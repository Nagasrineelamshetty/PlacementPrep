import { Router } from "express";

import { getTopics } from "../controllers/topic.controller";
import { getSubtopicsByTopic } from "../controllers/subtopic.controller";
import { getProblemsBySubtopic } from "../controllers/problem.controller";
import { updateProblemStatus } from "../controllers/progress.controller";

const router = Router();

/* ================= TOPICS ================= */

router.get("/topics", getTopics);

/* ================= SUBTOPICS ================= */

router.get("/topics/:topicId/subtopics", getSubtopicsByTopic);

/* ================= PROBLEMS ================= */

router.get(
  "/subtopics/:subtopicId/problems",
  getProblemsBySubtopic
);

/* ================= USER PROGRESS ================= */

router.patch(
  "/problems/:problemId/status",
  updateProblemStatus
);

export default router;
