import { z } from "zod";

export const createRacSchema = z.object({
  scholarId: z
    .string({ error: "Scholar ID is required" })
    .regex(/^[a-f\d]{24}$/i, "Invalid Scholar ID"),
  committeeMembers: z
    .array(z.string().min(1, "Committee member name cannot be empty"), {
      error: "Committee members are required",
    })
    .min(1, "At least one committee member is required"),
  researchTitle: z
    .string({ error: "Research title is required" })
    .min(1, "Research title cannot be empty")
    .trim(),
  approvalLetterURL: z
    .string({ error: "Approval letter URL is required" })
    .min(1, "Approval letter URL cannot be empty")
    .url("Invalid URL format"),
  racDate: z
    .string({ error: "RAC date is required" })
    .datetime("Invalid date format"),
  status: z
    .enum(["pending", "approved", "rejected"])
    .optional()
    .default("pending"),
});

export const updateRacSchema = z.object({
  committeeMembers: z
    .array(z.string().min(1, "Committee member name cannot be empty"))
    .min(1, "At least one committee member is required")
    .optional(),
  researchTitle: z
    .string()
    .min(1, "Research title cannot be empty")
    .trim()
    .optional(),
  approvalLetterURL: z
    .string()
    .min(1, "Approval letter URL cannot be empty")
    .url("Invalid URL format")
    .optional(),
  racDate: z
    .string()
    .datetime("Invalid date format")
    .optional(),
  status: z
    .enum(["pending", "approved", "rejected"])
    .optional(),
});

export type CreateRacInput = z.infer<typeof createRacSchema>;
export type UpdateRacInput = z.infer<typeof updateRacSchema>;
