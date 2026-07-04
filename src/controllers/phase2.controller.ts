import type { Context } from "hono";
import { Phase2Service } from "../services/phase2.service.ts";
import { Phase1Service } from "../services/phase1.service.ts";
import { ScholarService } from "../services/scholar.service.ts";
import {
  createPhase2Schema,
  updatePhase2Schema,
} from "../schemas/phase2.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class Phase2Controller {
  static async create(c: Context) {
    const body = await c.req.json();

    const parsed = createPhase2Schema.safeParse(body);
    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase1Approved = await Phase1Service.findApprovedByScholarId(
      parsed.data.scholarId,
    );

    if (!phase1Approved) {
      throw ApiError.badRequest(
        "Phase 2 cannot be created until Phase 1 is approved",
      );
    }

    const existingApproved = await Phase2Service.findApprovedByScholarId(
      parsed.data.scholarId,
    );

    if (existingApproved) {
      throw ApiError.badRequest(
        "Phase 2 has already been approved for this scholar",
      );
    }

    const phase2 = await Phase2Service.create(parsed.data);
    return ApiResponse.created(c, phase2, "Phase 2 record created");
  }

  static async getAll(c: Context) {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 10;
    const result = await Phase2Service.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const phase2 = await Phase2Service.getById(id);
    return ApiResponse.success(c, phase2);
  }

  static async getByScholarId(c: Context) {
    const scholarId = c.req.param("scholarId")!;
    const phase2 = await Phase2Service.getByScholarId(scholarId);
    return ApiResponse.success(c, phase2);
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updatePhase2Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase2 = await Phase2Service.update(id!, parsed.data);

    if (parsed.data.status === "approved") {
      await ScholarService.update(phase2.scholarId as any, {
        courseProgress: "Phase 2",
      });
    }

    return ApiResponse.success(c, phase2, "Phase 2 updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await Phase2Service.delete(id);
    return ApiResponse.success(c, null, "Phase 2 deleted successfully");
  }
}
