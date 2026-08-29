import { Request, Response, NextFunction } from "express";
import * as taskService from "../services/task.service";

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = (req as any).parsedQuery || {};
    const tasks = await taskService.listTasks(req.userId as string, query);
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.getTaskById(req.userId as string, req.params.id);
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.createTask(req.userId as string, req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.updateTask(req.userId as string, req.params.id, req.body);
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const completeTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const completed = req.body.completed !== false; // default true
    const task = await taskService.setTaskCompletion(req.userId as string, req.params.id, completed);
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await taskService.deleteTask(req.userId as string, req.params.id);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await taskService.getTaskStats(req.userId as string);
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};
