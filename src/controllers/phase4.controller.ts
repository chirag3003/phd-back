import type { Context } from "hono";
import { Phase4Service } from "../services/phase4.service.ts";
import { Phase3Service } from "../services/phase3.service.ts";
import { ScholarService } from "../services/scholar.service.ts";
import {
  createPhase4Schema,
  updatePhase4Schema,
} from "../schemas/phase4.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class Phase4Controller {
  static async create(c: Context) {
    const body = await c.req.json();
    const parsed = createPhase4Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const seminar6Approved = await Phase3Service.findApprovedSeminar(
      parsed.data.scholarId,
      6,
    );

    if (!seminar6Approved) {
      throw ApiError.badRequest(
        "Phase 4 cannot be started until Phase 3 (Seminar 6) is approved",
      );
    }

    const existingPhase4 = await Phase4Service.findOneByScholarId(
      parsed.data.scholarId,
    );
    if (existingPhase4) {
      throw ApiError.badRequest(
        "Phase 4 record already exists for this scholar",
      );
    }

    const phase4 = await Phase4Service.create(parsed.data);
    return ApiResponse.created(c, phase4, "Phase 4 record created");
  }

  static async getAll(c: Context) {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 10;
    const result = await Phase4Service.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const phase4 = await Phase4Service.getById(id);
    return ApiResponse.success(c, phase4);
  }

  static async getByScholarId(c: Context) {
    const scholarId = c.req.param("scholarId")!;
    const phase4 = await Phase4Service.getByScholarId(scholarId);
    return ApiResponse.success(c, phase4);
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updatePhase4Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase4 = await Phase4Service.update(id!, parsed.data);

    if (parsed.data.stepD?.markDegreeAwarded === true) {
      await ScholarService.update(phase4.scholarId as any, {
        courseProgress: "Phase 4",
      });
    }

    return ApiResponse.success(c, phase4, "Phase 4 updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await Phase4Service.delete(id);
    return ApiResponse.success(c, null, "Phase 4 deleted successfully");
  }
}
