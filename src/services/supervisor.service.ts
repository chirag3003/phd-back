import { Supervisor } from "../models/supervisor.model.ts";
import { Scholar } from "../models/scholar.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreateSupervisorInput,
  UpdateSupervisorInput,
} from "../schemas/supervisor.schema.ts";

export class SupervisorService {
  static async create(data: CreateSupervisorInput) {
    return Supervisor.create(data);
  }

  static async getAll(page?: number, limit?: number) {
    if (page && limit) {
      const skip = (page - 1) * limit;
      const [items, total] = await Promise.all([
        Supervisor.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
        Supervisor.countDocuments(),
      ]);
      return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    const [items, total] = await Promise.all([
      Supervisor.find().sort({ createdAt: -1 }),
      Supervisor.countDocuments(),
    ]);
    return { items, total };
  }

  static async getById(id: string) {
    const supervisor = await Supervisor.findById(id);
    if (!supervisor) {
      throw ApiError.notFound("Supervisor not found");
    }
    return supervisor;
  }

  static async update(id: string, data: UpdateSupervisorInput) {
    const supervisor = await Supervisor.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!supervisor) {
      throw ApiError.notFound("Supervisor not found");
    }
    return supervisor;
  }

  static async delete(id: string) {
    const supervisor = await Supervisor.findByIdAndDelete(id);
    if (!supervisor) {
      throw ApiError.notFound("Supervisor not found");
    }
    await Scholar.updateMany({ supervisorId: id }, { $unset: { supervisorId: 1 } });
    return supervisor;
  }
}
