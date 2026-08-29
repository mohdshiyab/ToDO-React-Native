import { Priority } from "../types";

/**
 * Smart sorting algorithm.
 *
 * Rather than sorting purely by deadline, every active task is given a composite
 * score combining:
 *   1. priorityWeight   - the user's explicit priority choice
 *   2. deadlineUrgency  - how soon the deadline is (closer = higher)
 *   3. overdueBonus     - a strong flat bonus once a task has passed its deadline
 *
 * Higher scores are sorted first. This is a pure, deterministic function so it is
 * trivially unit-testable without touching the database.
 */

const PRIORITY_WEIGHT: Record<Priority, number> = {
  [Priority.LOW]: 1,
  [Priority.MEDIUM]: 2,
  [Priority.HIGH]: 3,
  [Priority.URGENT]: 4,
};

const OVERDUE_BONUS = 10;
const MAX_URGENCY = 5;
// Tasks due further than this many hours away get ~0 urgency contribution.
const URGENCY_WINDOW_HOURS = 72;

export interface ScorableTask {
  priority: Priority;
  deadline?: Date | string | null;
}

export const isOverdue = (task: { deadline?: Date | string | null; completed?: boolean }, now: Date = new Date()): boolean => {
  if (!task.deadline || task.completed) return false;
  return new Date(task.deadline).getTime() < now.getTime();
};

export const getDeadlineUrgency = (deadline?: Date | string | null, now: Date = new Date()): number => {
  if (!deadline) return 0;
  const hoursUntilDeadline = (new Date(deadline).getTime() - now.getTime()) / (1000 * 60 * 60);
  if (hoursUntilDeadline <= 0) return MAX_URGENCY; // handled separately by overdueBonus too
  if (hoursUntilDeadline >= URGENCY_WINDOW_HOURS) return 0;
  // Linear ramp: the closer the deadline, the higher the urgency score (0 -> MAX_URGENCY).
  return MAX_URGENCY * (1 - hoursUntilDeadline / URGENCY_WINDOW_HOURS);
};

export const getTaskScore = (task: ScorableTask, now: Date = new Date()): number => {
  const priorityWeight = PRIORITY_WEIGHT[task.priority] ?? PRIORITY_WEIGHT[Priority.MEDIUM];
  const deadlineUrgency = getDeadlineUrgency(task.deadline, now);
  const overdueBonus = isOverdue({ deadline: task.deadline }, now) ? OVERDUE_BONUS : 0;

  return priorityWeight + deadlineUrgency + overdueBonus;
};

export const sortTasksBySmartScore = <T extends ScorableTask>(tasks: T[], now: Date = new Date()): T[] => {
  return [...tasks].sort((a, b) => getTaskScore(b, now) - getTaskScore(a, now));
};
