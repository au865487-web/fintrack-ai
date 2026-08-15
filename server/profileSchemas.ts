import { z } from "zod";

export const supportedCurrencies = ["USD", "PKR", "EUR", "GBP"] as const;

export const updateProfileInput = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters for your name.")
    .max(160, "Your name must be 160 characters or fewer."),
  currency: z.enum(supportedCurrencies),
});

export type UpdateProfileInput = z.infer<typeof updateProfileInput>;
