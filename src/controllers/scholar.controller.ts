import type { Context } from "hono";
import { ScholarService } from "../services/scholar.service.ts";
import {
  createScholarSchema,
  updateScholarSchema,
} from "../schemas/scholar.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class ScholarController {
  static async create(c: Context) {
    const body = await c.req.json();
    const parsed = createScholarSchema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const scholar = await ScholarService.create(parsed.data);
    return ApiResponse.created(c, scholar, "Scholar registered successfully");
  }

  static async getAll(c: Context) {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 10;
    const result = await ScholarService.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const scholar = await ScholarService.getById(id);
    return ApiResponse.success(c, scholar);
  }

  static async getBySupervisorId(c: Context) {
    const supervisorId = c.req.param("supervisorId")!;
    const scholars = await ScholarService.getBySupervisorId(supervisorId);
    return ApiResponse.success(c, { items: scholars, total: scholars.length });
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updateScholarSchema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const scholar = await ScholarService.update(id!, parsed.data);
    return ApiResponse.success(c, scholar, "Scholar updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await ScholarService.delete(id);
    return ApiResponse.success(c, null, "Scholar deleted successfully");
  }
}
