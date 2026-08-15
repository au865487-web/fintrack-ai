import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

describe("profile authorization", () => {
  it("prevents unauthenticated callers from reading a profile", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {} as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    await expect(caller.profile.me()).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    });

    await expect(
      caller.profile.update({ fullName: "Unauthorised user", currency: "USD" }),
    ).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    });
  });
});
