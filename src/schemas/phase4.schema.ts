import { z } from "zod";

const stepSchema = z.object({
  progressReportURL: z
    .string({ error: "Progress report URL is required" })
    .min(1, "Progress report URL cannot be empty")
    .url("Invalid URL format"),
  panelMembers: z
    .array(z.string().min(1, "Panel member name cannot be empty"))
    .optional(),
});

const stepUpdateSchema = z.object({
  progressReportURL: z
    .string()
    .min(1, "Progress report URL cannot be empty")
    .url("Invalid URL format")
    .optional(),
  panelMembers: z
    .array(z.string().min(1, "Panel member name cannot be empty"))
    .optional(),
});

export const createPhase4Schema = z.object({
  scholarId: z
    .string({ error: "Scholar ID is required" })
    .regex(/^[a-f\d]{24}$/i, "Invalid Scholar ID"),
  stepA: stepSchema.optional(),
  stepB: stepSchema.optional(),
  stepC: stepSchema.optional(),
  stepD: z
    .object({
      markDegreeAwarded: z.boolean().optional(),
    })
    .optional(),
});

export const updatePhase4Schema = z.object({
  stepA: stepUpdateSchema.optional(),
  stepB: stepUpdateSchema.optional(),
  stepC: stepUpdateSchema.optional(),
  stepD: z
    .object({
      markDegreeAwarded: z.boolean().optional(),
    })
    .optional(),
});

export type CreatePhase4Input = z.infer<typeof createPhase4Schema>;
export type UpdatePhase4Input = z.infer<typeof updatePhase4Schema>;
