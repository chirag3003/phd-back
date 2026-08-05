import type { Context } from "hono";
import { Phase1Service } from "../services/phase1.service.ts";
import { ScholarService } from "../services/scholar.service.ts";
import {
  createPhase1Schema,
  updatePhase1Schema,
} from "../schemas/phase1.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class Phase1Controller {
  static async create(c: Context) {
    const body = await c.req.json();
    const parsed = createPhase1Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const existingApproved = await Phase1Service.findApprovedByScholarId(
      parsed.data.scholarId,
    );

    if (existingApproved) {
      throw ApiError.badRequest(
        "Phase 1 has already been approved for this scholar",
      );
    }

    const phase1 = await Phase1Service.create(parsed.data);
    await ScholarService.updateCourseProgress(phase1.scholarId as any, "Phase 2");
    return ApiResponse.created(c, phase1, "Phase 1 record created");
  }

  static async getAll(c: Context) {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 10;
    const result = await Phase1Service.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const phase1 = await Phase1Service.getById(id);
    return ApiResponse.success(c, phase1);
  }

  static async getByScholarId(c: Context) {
    const scholarId = c.req.param("scholarId")!;
    const phase1 = await Phase1Service.getByScholarId(scholarId);
    return ApiResponse.success(c, phase1);
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updatePhase1Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase1 = await Phase1Service.update(id!, parsed.data);

    if (parsed.data.status === "approved") {
      await ScholarService.update(phase1.scholarId as any, {
        courseProgress: "Phase 1",
      });
    }

    return ApiResponse.success(c, phase1, "Phase 1 updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await Phase1Service.delete(id);
    return ApiResponse.success(c, null, "Phase 1 deleted successfully");
  }
}
