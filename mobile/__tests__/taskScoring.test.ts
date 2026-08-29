import { getTaskScore, isTaskOverdue, sortTasksSmart } from "../src/utils/taskScoring";
import { Priority, Task } from "../src/types";

const baseTask = (overrides: Partial<Task>): Task => ({
  _id: "1",
  userId: "u1",
  title: "Task",
  priority: Priority.MEDIUM,
  category: "OTHER" as any,
  tags: [],
  completed: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
});

describe("isTaskOverdue", () => {
  it("flags a past deadline as overdue when incomplete", () => {
    const task = baseTask({ deadline: new Date(Date.now() - 1000 * 60).toISOString() });
    expect(isTaskOverdue(task)).toBe(true);
  });

  it("never flags a completed task as overdue", () => {
    const task = baseTask({ deadline: new Date(Date.now() - 1000 * 60).toISOString(), completed: true });
    expect(isTaskOverdue(task)).toBe(false);
  });
});

describe("sortTasksSmart", () => {
  it("puts an overdue URGENT task ahead of a distant LOW priority task", () => {
    const low = baseTask({ _id: "low", priority: Priority.LOW, deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString() });
    const urgent = baseTask({ _id: "urgent", priority: Priority.URGENT, deadline: new Date(Date.now() - 1000 * 60 * 60).toISOString() });
    const sorted = sortTasksSmart([low, urgent]);
    expect(sorted[0]._id).toBe("urgent");
  });

  it("keeps completed tasks after all active tasks", () => {
    const done = baseTask({ _id: "done", completed: true });
    const active = baseTask({ _id: "active", completed: false });
    const sorted = sortTasksSmart([done, active]);
    expect(sorted[sorted.length - 1]._id).toBe("done");
  });
});
