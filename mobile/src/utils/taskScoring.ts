// Mirrors the backend's smart-sorting algorithm (server/src/utils/taskScoring.ts) so the
// client can re-rank an already-fetched task list instantly (e.g. after a local optimistic
// update) without waiting on a round-trip to the API.
import { Priority, Task } from "../types";

const PRIORITY_WEIGHT: Record<Priority, number> = {
  [Priority.LOW]: 1,
  [Priority.MEDIUM]: 2,
  [Priority.HIGH]: 3,
  [Priority.URGENT]: 4,
};

const OVERDUE_BONUS = 10;
const MAX_URGENCY = 5;
const URGENCY_WINDOW_HOURS = 72;

export const isTaskOverdue = (task: Pick<Task, "deadline" | "completed">, now: Date = new Date()): boolean => {
  if (!task.deadline || task.completed) return false;
  return new Date(task.deadline).getTime() < now.getTime();
};

const getDeadlineUrgency = (deadline?: string, now: Date = new Date()): number => {
  if (!deadline) return 0;
  const hours = (new Date(deadline).getTime() - now.getTime()) / (1000 * 60 * 60);
  if (hours <= 0) return MAX_URGENCY;
  if (hours >= URGENCY_WINDOW_HOURS) return 0;
  return MAX_URGENCY * (1 - hours / URGENCY_WINDOW_HOURS);
};

export const getTaskScore = (task: Pick<Task, "priority" | "deadline" | "completed">, now: Date = new Date()): number => {
  const priorityWeight = PRIORITY_WEIGHT[task.priority] ?? PRIORITY_WEIGHT[Priority.MEDIUM];
  const deadlineUrgency = getDeadlineUrgency(task.deadline, now);
  const overdueBonus = isTaskOverdue(task, now) ? OVERDUE_BONUS : 0;
  return priorityWeight + deadlineUrgency + overdueBonus;
};

export const sortTasksSmart = (tasks: Task[]): Task[] => {
  const active = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);
  const sortedActive = [...active].sort((a, b) => getTaskScore(b) - getTaskScore(a));
  return [...sortedActive, ...completed];
};
