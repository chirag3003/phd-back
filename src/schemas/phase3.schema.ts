import { z } from "zod";

export const createPhase3Schema = z.object({
  scholarId: z
    .string({ error: "Scholar ID is required" })
    .regex(/^[a-f\d]{24}$/i, "Invalid Scholar ID"),
  progressReportURL: z
    .string({ error: "Progress report URL is required" })
    .min(1, "Progress report URL cannot be empty")
    .url("Invalid URL format"),
  status: z
    .enum(["approved", "rejected"])
    .optional(),
  seminarNo: z
    .number({ error: "Seminar number is required" })
    .int("Seminar number must be an integer")
    .min(1, "Seminar number must be at least 1")
    .max(6, "Seminar number must be at most 6"),
});

export const updatePhase3Schema = z.object({
  progressReportURL: z
    .string()
    .min(1, "Progress report URL cannot be empty")
    .url("Invalid URL format")
    .optional(),
  status: z.enum(["approved", "rejected"]).optional(),
  seminarNo: z
    .number()
    .int("Seminar number must be an integer")
    .min(1, "Seminar number must be at least 1")
    .max(6, "Seminar number must be at most 6")
    .optional(),
});

export type CreatePhase3Input = z.infer<typeof createPhase3Schema>;
export type UpdatePhase3Input = z.infer<typeof updatePhase3Schema>;
