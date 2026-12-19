import { cn } from "../utils";

describe("cn", () => {
  it("should merge class names correctly", () => {
    const result = cn("foo", "bar");
    expect(result).toBe("foo bar");
  });

  it("should handle conditional classes and tailwind conflicts", () => {
    const result = cn("p-2 p-4", {
      "bg-red-500": true,
      "bg-blue-500": false,
    });
    expect(result).toBe("p-4 bg-red-500");
  });
});
