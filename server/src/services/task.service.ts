import { Task } from "../models/Task";
import { AppError } from "../middleware/error.middleware";
import { CreateTaskInput, UpdateTaskInput } from "../validators/task.validator";
import { sortTasksBySmartScore, isOverdue } from "../utils/taskScoring";

interface TaskQuery {
  status?: "all" | "active" | "completed" | "overdue";
  priority?: string;
  category?: string;
  search?: string;
  sort?: "smart" | "deadline" | "createdAt";
}

/**
 * Every function here takes an explicit userId and every Mongo query is scoped to
 * it (`Task.find({ userId, ... })`). This is the critical security boundary that
 * prevents one user from ever reading or mutating another user's tasks.
 */

export const listTasks = async (userId: string, query: TaskQuery) => {
  const filter: Record<string, any> = { userId };

  if (query.status === "completed") filter.completed = true;
  if (query.status === "active") filter.completed = false;
  if (query.status === "overdue") {
    filter.completed = false;
    filter.deadline = { $lt: new Date() };
  }

  if (query.priority) filter.priority = query.priority;
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: query.search };

  let tasks: any[] = await Task.find(filter).sort({ createdAt: -1 }).lean();

  if (query.sort !== "createdAt") {
    // Default behaviour: rank active tasks by the smart composite score, but keep
    // completed tasks at the bottom (by completion date) unless the caller asked
    // for the full "all" view explicitly with a different sort.
    const active = tasks.filter((t) => !t.completed);
    const completed = tasks.filter((t) => t.completed);
    tasks = [...sortTasksBySmartScore(active), ...completed];
  }

  return tasks.map((t) => ({ ...t, overdue: isOverdue(t) }));
};

export const getTaskById = async (userId: string, taskId: string) => {
  const task = await Task.findOne({ _id: taskId, userId });
  if (!task) {
    throw new AppError("Task not found", 404);
  }
  return { ...task.toJSON(), overdue: isOverdue(task) };
};

export const createTask = async (userId: string, input: CreateTaskInput) => {
  const task = await Task.create({ ...input, userId });
  return task.toJSON();
};

export const updateTask = async (userId: string, taskId: string, input: UpdateTaskInput) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId },
    { $set: input },
    { new: true, runValidators: true }
  );
  if (!task) {
    throw new AppError("Task not found", 404);
  }
  return task.toJSON();
};

export const setTaskCompletion = async (userId: string, taskId: string, completed: boolean) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId },
    { $set: { completed, completedAt: completed ? new Date() : null } },
    { new: true }
  );
  if (!task) {
    throw new AppError("Task not found", 404);
  }
  return task.toJSON();
};

export const deleteTask = async (userId: string, taskId: string) => {
  const task = await Task.findOneAndDelete({ _id: taskId, userId });
  if (!task) {
    throw new AppError("Task not found", 404);
  }
  return { id: taskId };
};

export const getTaskStats = async (userId: string) => {
  const tasks = await Task.find({ userId }).lean();
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const overdue = tasks.filter((t) => isOverdue(t)).length;
  const highPriority = tasks.filter((t) => !t.completed && (t.priority === "HIGH" || t.priority === "URGENT")).length;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const completedToday = tasks.filter(
    (t) => t.completed && t.completedAt && new Date(t.completedAt) >= startOfToday
  ).length;

  return {
    total,
    completed,
    active,
    overdue,
    highPriority,
    completedToday,
    completionPercentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
};
