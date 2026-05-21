import type { Context } from "hono";

export class SupervisorController {
  static async create(c: Context) {
    return c.text("Create Supervisor");
  }
}
