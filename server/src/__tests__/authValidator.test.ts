import { registerSchema, loginSchema } from "../validators/auth.validator";

describe("registerSchema", () => {
  it("rejects an invalid email", () => {
    const result = registerSchema.safeParse({ name: "Jane", email: "not-an-email", password: "secret123" });
    expect(result.success).toBe(false);
  });

  it("rejects a password shorter than 6 characters", () => {
    const result = registerSchema.safeParse({ name: "Jane", email: "jane@test.com", password: "123" });
    expect(result.success).toBe(false);
  });

  it("accepts valid registration input", () => {
    const result = registerSchema.safeParse({ name: "Jane", email: "Jane@Test.com", password: "secret123" });
    expect(result.success).toBe(true);
  });
});

describe("loginSchema", () => {
  it("requires a password", () => {
    const result = loginSchema.safeParse({ email: "jane@test.com", password: "" });
    expect(result.success).toBe(false);
  });
});
