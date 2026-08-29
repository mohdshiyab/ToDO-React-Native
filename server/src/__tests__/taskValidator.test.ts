import { createTaskSchema } from "../validators/task.validator";

describe("createTaskSchema", () => {
  it("rejects a task with an empty title", () => {
    const result = createTaskSchema.safeParse({ title: "" });
    expect(result.success).toBe(false);
  });

  it("rejects a deadline earlier than the scheduled date", () => {
    const result = createTaskSchema.safeParse({
      title: "Test",
      scheduledAt: "2026-09-02T10:00:00.000Z",
      deadline: "2026-09-01T10:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid task and applies defaults", () => {
    const result = createTaskSchema.safeParse({ title: "Write report" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priority).toBe("MEDIUM");
      expect(result.data.category).toBe("OTHER");
    }
  });
});
