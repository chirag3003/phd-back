import { Supervisor } from "../models/supervisor.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreateSupervisorInput,
  UpdateSupervisorInput,
} from "../schemas/supervisor.schema.ts";

export class SupervisorService {
  static async create(data: CreateSupervisorInput) {
    return Supervisor.create(data);
  }

  static async getAll() {
    const [items, total] = await Promise.all([
      Supervisor.find()
        .sort({ createdAt: -1 }),
      Supervisor.countDocuments(),
    ]);
    return {
      items,
      total
    };
  }

  static async getById(id: string) {
    const post = await Supervisor.findById(id).populate("author");
    if (!post) {
      throw ApiError.notFound("Supervisor not found");
    }
    return post;
  }

  static async update(id: string, data: UpdateSupervisorInput) {
    const post = await Supervisor.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("author");
    if (!post) {
      throw ApiError.notFound("Supervisor not found");
    }
    return post;
  }

  static async delete(id: string) {
    const post = await Supervisor.findByIdAndDelete(id);
    if (!post) {
      throw ApiError.notFound("Supervisor not found");
    }
    return post;
  }
}
