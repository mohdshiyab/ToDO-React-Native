import { z } from "zod";
import { Priority, Category } from "../types";

const isoDate = z.coerce.date();

export const createTaskSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(200),
    description: z.string().trim().max(2000).optional().default(""),
    scheduledAt: isoDate.optional(),
    deadline: isoDate.optional(),
    priority: z.nativeEnum(Priority).optional().default(Priority.MEDIUM),
    category: z.nativeEnum(Category).optional().default(Category.OTHER),
    tags: z.array(z.string().trim().max(30)).max(10).optional().default([]),
  })
  // Business rule: a task can't be due before it's scheduled to start.
  .refine(
    (data) => !data.scheduledAt || !data.deadline || data.deadline >= data.scheduledAt,
    { message: "Deadline must not be earlier than the scheduled date/time", path: ["deadline"] }
  );

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    description: z.string().trim().max(2000).optional(),
    scheduledAt: isoDate.optional(),
    deadline: isoDate.optional(),
    priority: z.nativeEnum(Priority).optional(),
    category: z.nativeEnum(Category).optional(),
    tags: z.array(z.string().trim().max(30)).max(10).optional(),
  })
  .refine(
    (data) => !data.scheduledAt || !data.deadline || data.deadline >= data.scheduledAt,
    { message: "Deadline must not be earlier than the scheduled date/time", path: ["deadline"] }
  );

export const taskQuerySchema = z.object({
  status: z.enum(["all", "active", "completed", "overdue"]).optional(),
  priority: z.nativeEnum(Priority).optional(),
  category: z.nativeEnum(Category).optional(),
  search: z.string().trim().max(100).optional(),
  sort: z.enum(["smart", "deadline", "createdAt"]).optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
