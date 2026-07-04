import type { Context } from "hono";
import { SupervisorService } from "../services/supervisor.service.ts";
import {
  createSupervisorSchema,
  updateSupervisorSchema,
} from "../schemas/supervisor.schema.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { ApiError } from "../lib/api-error.ts";

export class SupervisorController {
  static async create(c: Context) {
    const body = await c.req.json();
    const parsed = createSupervisorSchema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const supervisor = await SupervisorService.create(parsed.data);
    return ApiResponse.created(c, supervisor, "Supervisor added successfully");
  }

  static async getAll(c: Context) {
    const page = c.req.query("page") ? Number(c.req.query("page")) : undefined;
    const limit = c.req.query("limit") ? Number(c.req.query("limit")) : undefined;
    const result = await SupervisorService.getAll(page, limit);
    return ApiResponse.success(c, result);
  }

  static async getById(c: Context) {
    const id = c.req.param("id")!;
    const supervisor = await SupervisorService.getById(id);
    return ApiResponse.success(c, supervisor);
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updateSupervisorSchema.safeParse(body);

    if (!parsed.success) {
      throw ApiError.badRequest("Validation failed", parsed.error.issues);
    }

    const supervisor = await SupervisorService.update(id!, parsed.data);
    return ApiResponse.success(c, supervisor, "Supervisor updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await SupervisorService.delete(id);
    return ApiResponse.success(c, null, "Supervisor deleted successfully");
  }
}
