import { create } from "zustand";
import { Task, TaskFilters, TaskStats } from "../types";
import {
  fetchTasks,
  createTaskRequest,
  updateTaskRequest,
  setTaskCompletionRequest,
  deleteTaskRequest,
  fetchTaskStats,
  CreateTaskPayload,
} from "../services/taskService";

interface TaskState {
  tasks: Task[];
  stats: TaskStats | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  filters: TaskFilters;
  setFilters: (filters: TaskFilters) => void;
  fetchAll: () => Promise<void>;
  refresh: () => Promise<void>;
  createTask: (payload: CreateTaskPayload) => Promise<Task>;
  updateTask: (taskId: string, payload: CreateTaskPayload) => Promise<Task>;
  toggleComplete: (taskId: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  loadStats: () => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  stats: null,
  loading: false,
  refreshing: false,
  error: null,
  filters: { status: "all" },

  setFilters: (filters) => set({ filters }),

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const tasks = await fetchTasks(get().filters);
      set({ tasks, loading: false });
    } catch (error: any) {
      set({ loading: false, error: error.message });
    }
  },

  refresh: async () => {
    set({ refreshing: true, error: null });
    try {
      const tasks = await fetchTasks(get().filters);
      set({ tasks, refreshing: false });
    } catch (error: any) {
      set({ refreshing: false, error: error.message });
    }
  },

  createTask: async (payload) => {
    const task = await createTaskRequest(payload);
    set({ tasks: [task, ...get().tasks] });
    get().loadStats();
    return task;
  },

  updateTask: async (taskId, payload) => {
    const updated = await updateTaskRequest(taskId, payload);
    set({ tasks: get().tasks.map((t) => (t._id === taskId ? updated : t)) });
    return updated;
  },

  // Optimistic completion toggle: flip the UI immediately, then sync with the
  // server. If the request fails, the previous state is restored and an error
  // is surfaced, so the UI never silently drifts from the backend.
  toggleComplete: async (taskId) => {
    const previousTasks = get().tasks;
    const target = previousTasks.find((t) => t._id === taskId);
    if (!target) return;

    const optimistic = previousTasks.map((t) =>
      t._id === taskId ? { ...t, completed: !t.completed } : t
    );
    set({ tasks: optimistic });

    try {
      const updated = await setTaskCompletionRequest(taskId, !target.completed);
      set({ tasks: get().tasks.map((t) => (t._id === taskId ? updated : t)) });
      get().loadStats();
    } catch (error: any) {
      set({ tasks: previousTasks, error: error.message });
    }
  },

  deleteTask: async (taskId) => {
    const previousTasks = get().tasks;
    set({ tasks: previousTasks.filter((t) => t._id !== taskId) });
    try {
      await deleteTaskRequest(taskId);
      get().loadStats();
    } catch (error: any) {
      set({ tasks: previousTasks, error: error.message });
    }
  },

  loadStats: async () => {
    try {
      const stats = await fetchTaskStats();
      set({ stats });
    } catch {
      // Non-critical - stats card just stays stale until the next successful load.
    }
  },
}));
