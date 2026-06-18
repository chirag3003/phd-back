import type { Context } from "hono";
import { Phase3Service } from "../services/phase3.service.ts";
import { Phase2Service } from "../services/phase2.service.ts";
//import { ScholarService } from "../services/scholar.service.ts";
import {
  createPhase3Schema,
  updatePhase3Schema,
} from "../schemas/phase3.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class Phase3Controller {
  static async create(c: Context) {
    const body = await c.req.json();

    const parsed = createPhase3Schema.safeParse(body);
    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase2Approved = await Phase2Service.findApprovedByScholarId(
      parsed.data.scholarId,
    );

    if (!phase2Approved) {
      throw ApiError.badRequest(
        "Phase 3 cannot be created until Phase 2 is approved",
      );
    }

    //const phase1Seminar1Approved = await Phase1Service.

    const existingSeminarApproved = await Phase3Service.findApprovedSeminar(
      parsed.data.scholarId,
      parsed.data.seminarNo,
    );

    if (existingSeminarApproved) {
      throw ApiError.badRequest(
        "Phase 3 has already been approved for this scholar",
      );
    }

    const phase3 = await Phase3Service.create(parsed.data);
    return c.json(phase3, {
      status: 201,
    });
  }

  static async getAll(c: Context) {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 10;
    const result = await Phase3Service.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const phase3 = await Phase3Service.getById(id);
    return ApiResponse.success(c, phase3);
  }

  static async getByScholarId(c: Context) {
    const scholarId = c.req.param("scholarId")!;
    const phase3 = await Phase3Service.getByScholarId(scholarId);
    return ApiResponse.success(c, phase3);
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updatePhase3Schema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const phase3 = await Phase3Service.update(id!, parsed.data);
    return c.json(phase3, "Phase 3 updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await Phase3Service.delete(id);
    return c.json("Phase 3 deleted successfully");
  }
}
