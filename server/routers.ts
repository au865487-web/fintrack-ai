import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { getOrCreateProfile, updateProfileForUser } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { updateProfileInput } from "./profileSchemas";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  profile: router({
    me: protectedProcedure.query(async ({ ctx }) => {
      try {
        return await getOrCreateProfile({
          userId: ctx.user.id,
          name: ctx.user.name,
          email: ctx.user.email,
        });
      } catch (error) {
        console.error("[Profile] Could not load profile", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not load your profile. Please try again.",
        });
      }
    }),
    update: protectedProcedure
      .input(updateProfileInput)
      .mutation(async ({ ctx, input }) => {
        try {
          return await updateProfileForUser(ctx.user.id, input);
        } catch (error) {
          console.error("[Profile] Could not update profile", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "We could not save your profile. Please try again.",
          });
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
