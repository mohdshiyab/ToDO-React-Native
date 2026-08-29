import { Router } from "express";
import * as taskController from "../controllers/task.controller";
import { requireAuth } from "../middleware/auth.middleware";
import { validateBody, validateQuery } from "../middleware/validation.middleware";
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from "../validators/task.validator";

const router = Router();

// All task routes require a valid JWT; requireAuth attaches req.userId used everywhere below.
router.use(requireAuth);

router.get("/stats", taskController.getStats);
router.get("/", validateQuery(taskQuerySchema), taskController.getTasks);
router.get("/:id", taskController.getTask);
router.post("/", validateBody(createTaskSchema), taskController.createTask);
router.put("/:id", validateBody(updateTaskSchema), taskController.updateTask);
router.patch("/:id/complete", taskController.completeTask);
router.delete("/:id", taskController.deleteTask);

export default router;
