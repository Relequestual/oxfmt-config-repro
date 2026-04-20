import { describe, it, expect } from "vitest";

describe("example", () => {
  it("should use double quotes by default", () => {
    const message = "hello world";
    expect(message).toBe("hello world");
  });
});
