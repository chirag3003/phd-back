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
    return c.json(supervisor, {
      status: 201,
    });
  }

  static async getAll(c: Context) {
    const result = await SupervisorService.getAll();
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
    return c.json(supervisor, "Supervisor updated successfully");
  }

  static async delete(c: Context) {
    const id = c.req.param("id")!;
    await SupervisorService.delete(id);
    return c.json("Supervisor deleted successfully");
  }
}
