import { getTaskScore, isOverdue, sortTasksBySmartScore } from "../utils/taskScoring";
import { Priority } from "../types";

describe("isOverdue", () => {
  it("returns true when deadline is in the past and task is incomplete", () => {
    const past = new Date(Date.now() - 1000 * 60 * 60);
    expect(isOverdue({ deadline: past, completed: false })).toBe(true);
  });

  it("returns false when the task is already completed", () => {
    const past = new Date(Date.now() - 1000 * 60 * 60);
    expect(isOverdue({ deadline: past, completed: true })).toBe(false);
  });

  it("returns false when there is no deadline", () => {
    expect(isOverdue({ completed: false })).toBe(false);
  });
});

describe("getTaskScore", () => {
  it("gives a higher score to URGENT than LOW at the same deadline", () => {
    const deadline = new Date(Date.now() + 1000 * 60 * 60 * 24);
    const urgent = getTaskScore({ priority: Priority.URGENT, deadline });
    const low = getTaskScore({ priority: Priority.LOW, deadline });
    expect(urgent).toBeGreaterThan(low);
  });

  it("gives overdue tasks a strong bonus over non-overdue tasks of the same priority", () => {
    const overdue = getTaskScore({ priority: Priority.HIGH, deadline: new Date(Date.now() - 1000) });
    const upcoming = getTaskScore({ priority: Priority.HIGH, deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10) });
    expect(overdue).toBeGreaterThan(upcoming);
  });
});

describe("sortTasksBySmartScore", () => {
  it("ranks an overdue URGENT task above a far-future LOW priority task", () => {
    const tasks = [
      { id: "low", priority: Priority.LOW, deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30) },
      { id: "urgent-overdue", priority: Priority.URGENT, deadline: new Date(Date.now() - 1000 * 60 * 60) },
    ];
    const sorted = sortTasksBySmartScore(tasks);
    expect(sorted[0].id).toBe("urgent-overdue");
  });
});
