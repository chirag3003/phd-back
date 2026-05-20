import { z } from "zod";

export const createSupervisorSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .min(1, "Name cannot be empty")
    .max(50, "Name must be less than 50 characters")
    .trim(),
  email: z
    .string({ error: "Email is required" })
    .email("Invalid email address")
    .toLowerCase()
    .trim(),
  websiteLink: z
    .string({ error: "Website link is required" })
    .min(1, "Website link cannot be empty")
    .url("Invalid URL format")
    .trim(),
  designation: z
    .enum(["Professor", "Associate Professor", "Assistant Professor", "Lecturer"])
    .optional(),
  department: z
    .string({ error: "Department is required" })
    .min(1, "Department cannot be empty"),
  interestArea: z
    .array(z.string().min(1, "Interest area cannot be empty"), {
      error: "Interest area is required",
    })
    .min(1, "At least one interest area is required"),
  phoneNumber: z
    .string({ error: "Phone number is required" })
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d{10}$/, "Phone number must contain only digits")
    .trim(),
  profilePicture: z
    .string()
    .url("Invalid URL format")
    .trim()
    .optional(),
});

export const updateSupervisorSchema = z.object({
  name: z
    .string()
    .min(1, "Name cannot be empty")
    .max(50, "Name must be less than 50 characters")
    .trim()
    .optional(),
  email: z
    .string()
    .email("Invalid email address")
    .toLowerCase()
    .trim()
    .optional(),
  websiteLink: z
    .string()
    .min(1, "Website link cannot be empty")
    .url("Invalid URL format")
    .trim()
    .optional(),
  designation: z
    .enum(["Professor", "Associate Professor", "Assistant Professor", "Lecturer"])
    .optional(),
  department: z
    .string()
    .min(1, "Department cannot be empty")
    .optional(),
  interestArea: z
    .array(z.string().min(1, "Interest area cannot be empty"))
    .min(1, "At least one interest area is required")
    .optional(),
  phoneNumber: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d{10}$/, "Phone number must contain only digits")
    .trim()
    .optional(),
  profilePicture: z
    .string()
    .url("Invalid URL format")
    .trim()
    .optional(),
});

export type CreateSupervisorInput = z.infer<typeof createSupervisorSchema>;
export type UpdateSupervisorInput = z.infer<typeof updateSupervisorSchema>;
