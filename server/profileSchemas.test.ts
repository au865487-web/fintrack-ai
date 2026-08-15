import { describe, expect, it } from "vitest";
import { updateProfileInput } from "./profileSchemas";

describe("profile validation", () => {
  it("accepts each supported currency and trims a valid name", () => {
    const parsed = updateProfileInput.parse({
      fullName: "  Ada Lovelace  ",
      currency: "PKR",
    });

    expect(parsed).toEqual({ fullName: "Ada Lovelace", currency: "PKR" });
  });

  it("rejects an unsupported currency and too-short name", () => {
    const result = updateProfileInput.safeParse({
      fullName: "A",
      currency: "JPY",
    });

    expect(result.success).toBe(false);
  });
});
