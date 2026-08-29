import mongoose, { Schema, Document, Types } from "mongoose";
import { Priority, Category } from "../types";

export interface ITask extends Document {
  userId: Types.ObjectId;
  title: string;
  description?: string;
  scheduledAt?: Date;
  deadline?: Date;
  priority: Priority;
  category: Category;
  tags: string[];
  completed: boolean;
  completedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    scheduledAt: { type: Date },
    deadline: { type: Date },
    priority: {
      type: String,
      enum: Object.values(Priority),
      default: Priority.MEDIUM,
    },
    category: {
      type: String,
      enum: Object.values(Category),
      default: Category.OTHER,
    },
    tags: { type: [String], default: [] },
    completed: { type: Boolean, default: false, index: true },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Compound indexes to speed up the most common query patterns:
// "give me this user's tasks, filtered/sorted by status, priority, or deadline".
taskSchema.index({ userId: 1, completed: 1 });
taskSchema.index({ userId: 1, deadline: 1 });
taskSchema.index({ userId: 1, priority: 1 });
taskSchema.index({ userId: 1, category: 1 });
// Text index to support the search feature across title/description/tags.
taskSchema.index({ title: "text", description: "text", tags: "text" });

taskSchema.set("toJSON", {
  transform: (_doc, ret: any) => {
    delete ret.__v;
    return ret;
  },
});

export const Task = mongoose.model<ITask>("Task", taskSchema);
