import type { Context } from "hono";
import { z } from "zod";
import { UploadService } from "../services/upload.service.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

const presignSchema = z.object({
  fileName: z.string().min(1, "File name is required"),
  contentType: z
    .string()
    .refine(
      (val) => val === "application/pdf" || val.startsWith("application/"),
      "Content type must be a valid MIME type",
    ),
  folder: z.string().optional().default("documents"),
});

export class UploadController {
  static async getPresignedUrl(c: Context) {
    const body = await c.req.json();
    const parsed = presignSchema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const result = await UploadService.getPresignedUploadUrl(
      parsed.data.fileName,
      parsed.data.contentType,
      parsed.data.folder,
    );

    return ApiResponse.success(c, result);
  }
}
