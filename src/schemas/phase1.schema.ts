import { z } from "zod";

export const createPhase1Schema = z.object({
  scholarId: z
    .string({ error: "Scholar ID is required" })
    .regex(/^[a-f\d]{24}$/i, "Invalid Scholar ID"),
  markSheetURL: z
    .string({ error: "Mark sheet URL is required" })
    .min(1, "Mark sheet URL cannot be empty")
    .url("Invalid URL format"),
  status: z
    .enum(["pending", "approved", "rejected"])
    .optional()
    .default("pending"),
  submissionDate: z
    .string({ error: "Submission date is required" })
    .datetime("Invalid date format"),
});

export const updatePhase1Schema = z.object({
  markSheetURL: z
    .string()
    .min(1, "Mark sheet URL cannot be empty")
    .url("Invalid URL format")
    .optional(),
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  submissionDate: z.string().datetime("Invalid date format").optional(),
});

export type CreatePhase1Input = z.infer<typeof createPhase1Schema>;
export type UpdatePhase1Input = z.infer<typeof updatePhase1Schema>;
