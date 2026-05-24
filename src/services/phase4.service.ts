import { Phase4 } from "../models/phase4.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreatePhase4Input,
  UpdatePhase4Input,
} from "../schemas/phase4.schema.ts";

export class Phase4Service {
  static async findOneByScholarId(scholarId: string) {
    return Phase4.findOne({ scholarId });
  }

  static async create(data: CreatePhase4Input) {
    return Phase4.create(data);
  }

  static async getAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Phase4.find()
        .populate("scholarId", "name prn email")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Phase4.countDocuments(),
    ]);
    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  static async getById(id: string) {
    const phase4 = await Phase4.findById(id).populate("scholarId", "name prn email");
    if (!phase4) {
      throw ApiError.notFound("Phase 4 record not found");
    }
    return phase4;
  }

  static async getByScholarId(scholarId: string) {
    const phase4 = await Phase4.findOne({ scholarId }).populate("scholarId", "name prn email");
    if (!phase4) {
      throw ApiError.notFound("Phase 4 record not found for this scholar");
    }
    return phase4;
  }

  static async update(id: string, data: UpdatePhase4Input) {
    const phase4 = await Phase4.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("scholarId", "name prn email");
    if (!phase4) {
      throw ApiError.notFound("Phase 4 record not found");
    }
    return phase4;
  }

  static async delete(id: string) {
    const phase4 = await Phase4.findByIdAndDelete(id);
    if (!phase4) {
      throw ApiError.notFound("Phase 4 record not found");
    }
    return phase4;
  }
}
