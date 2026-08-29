import { api } from "./api";
import { Task, TaskFilters, TaskStats } from "../types";

export const fetchTasks = async (filters: TaskFilters = {}): Promise<Task[]> => {
  const res = await api.get("/tasks", { params: filters });
  return res.data.data;
};

export const fetchTaskById = async (taskId: string): Promise<Task> => {
  const res = await api.get(`/tasks/${taskId}`);
  return res.data.data;
};

export const fetchTaskStats = async (): Promise<TaskStats> => {
  const res = await api.get("/tasks/stats");
  return res.data.data;
};

export type CreateTaskPayload = Partial<
  Pick<Task, "title" | "description" | "scheduledAt" | "deadline" | "priority" | "category" | "tags">
>;

export const createTaskRequest = async (payload: CreateTaskPayload): Promise<Task> => {
  const res = await api.post("/tasks", payload);
  return res.data.data;
};

export const updateTaskRequest = async (taskId: string, payload: CreateTaskPayload): Promise<Task> => {
  const res = await api.put(`/tasks/${taskId}`, payload);
  return res.data.data;
};

export const setTaskCompletionRequest = async (taskId: string, completed: boolean): Promise<Task> => {
  const res = await api.patch(`/tasks/${taskId}/complete`, { completed });
  return res.data.data;
};

export const deleteTaskRequest = async (taskId: string): Promise<void> => {
  await api.delete(`/tasks/${taskId}`);
};
