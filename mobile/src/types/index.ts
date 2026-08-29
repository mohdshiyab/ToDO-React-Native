export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export enum Category {
  WORK = "WORK",
  PERSONAL = "PERSONAL",
  STUDY = "STUDY",
  SHOPPING = "SHOPPING",
  HEALTH = "HEALTH",
  OTHER = "OTHER",
}

export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  scheduledAt?: string;
  deadline?: string;
  priority: Priority;
  category: Category;
  tags: string[];
  completed: boolean;
  completedAt?: string | null;
  overdue?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  highPriority: number;
  completedToday: number;
  completionPercentage: number;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export type TaskStatusFilter = "all" | "active" | "completed" | "overdue";

export interface TaskFilters {
  status?: TaskStatusFilter;
  priority?: Priority;
  category?: Category;
  search?: string;
}

// Navigation param lists
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  Home: undefined;
  AddTask: undefined;
  EditTask: { taskId: string };
  TaskDetails: { taskId: string };
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  App: undefined;
};
