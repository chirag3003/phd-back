import { z } from "zod";

export const createScholarSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .min(1, "Name cannot be empty")
    .max(50, "Name must be less than 50 characters")
    .trim(),
  profilePicture: z.string().url("Invalid URL format").trim().optional(),
  prn: z
    .string({ error: "PRN is required" })
    .min(1, "PRN cannot be empty")
    .trim(),
  email: z
    .string({ error: "Email is required" })
    .email("Invalid email address")
    .toLowerCase()
    .trim(),
  gender: z.enum(["Male", "Female", "Other"], {
    error: "Gender is required",
  }),
  dateOfBirth: z
    .string({ error: "Date of birth is required" })
    .datetime("Invalid date format"),
  category: z.enum(["General", "SC", "ST", "OBC", "EWS"], {
    error: "Category is required",
  }),
  admissionDate: z
    .string({ error: "Admission date is required" })
    .datetime("Invalid date format"),
  batchYear: z
    .number({ error: "Batch year is required" })
    .int("Batch year must be an integer")
    .min(2000, "Batch year must be 2000 or later")
    .max(2100, "Batch year must be 2100 or earlier"),
  specialization: z
    .string({ error: "Specialization is required" })
    .min(1, "Specialization cannot be empty")
    .trim(),
  department: z
    .string({ error: "Department is required" })
    .min(1, "Department cannot be empty"),
  phoneNumber: z
    .string({ error: "Phone number is required" })
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d{10}$/, "Phone number must contain only digits")
    .trim(),
  courseProgress: z
    .enum(["Phase 1", "Phase 2", "Phase 3", "Phase 4"])
    .optional(),
  supervisorId: z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Invalid Supervisor ID")
    .optional(),
});

export const updateScholarSchema = z.object({
  name: z
    .string()
    .min(1, "Name cannot be empty")
    .max(50, "Name must be less than 50 characters")
    .trim()
    .optional(),
  profilePicture: z.string().url("Invalid URL format").trim().optional(),
  prn: z.string().min(1, "PRN cannot be empty").trim().optional(),
  email: z
    .string()
    .email("Invalid email address")
    .toLowerCase()
    .trim()
    .optional(),
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  dateOfBirth: z.string().datetime("Invalid date format").optional(),
  category: z.enum(["General", "SC", "ST", "OBC", "EWS"]).optional(),
  admissionDate: z.string().datetime("Invalid date format").optional(),
  batchYear: z
    .number()
    .int("Batch year must be an integer")
    .min(2000, "Batch year must be 2000 or later")
    .max(2100, "Batch year must be 2100 or earlier")
    .optional(),
  specialization: z
    .string()
    .min(1, "Specialization cannot be empty")
    .trim()
    .optional(),
  department: z.string().min(1, "Department cannot be empty").optional(),
  phoneNumber: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d{10}$/, "Phone number must contain only digits")
    .trim()
    .optional(),
  courseProgress: z
    .enum(["Phase 1", "Phase 2", "Phase 3", "Phase 4"])
    .optional(),
  supervisorId: z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Invalid Supervisor ID")
    .optional(),
});

export type CreateScholarInput = z.infer<typeof createScholarSchema>;
export type UpdateScholarInput = z.infer<typeof updateScholarSchema>;

// type myObject = {
//   name: string,
//   age: number
// };
// let  a: myObject
// a = {
//   name: "Anandita",
//   age: 21

// }
