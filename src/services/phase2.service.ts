import { Phase2 } from "../models/phase2.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreatePhase2Input,
  UpdatePhase2Input,
} from "../schemas/phase2.schema.ts";

export class Phase2Service {
  static async findApprovedByScholarId(scholarId: string) {
    return Phase2.findOne({ scholarId, status: "approved" });
  }

  static async create(data: CreatePhase2Input) {
    return Phase2.create(data);
  }

  static async getAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Phase2.find()
        .populate("scholarId", "name prn email")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Phase2.countDocuments(),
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
    const phase2 = await Phase2.findById(id).populate(
      "scholarId",
      "name prn email",
    );
    if (!phase2) {
      throw ApiError.notFound("Phase 2 record not found");
    }
    return phase2;
  }

  static async getByScholarId(scholarId: string) {
    const phase2 = await Phase2.findOne({ scholarId }).populate(
      "scholarId",
      "name prn email",
    );
    if (!phase2) {
      throw ApiError.notFound("Phase 2 record not found for this scholar");
    }
    return phase2;
  }

  static async update(id: string, data: UpdatePhase2Input) {
    const phase2 = await Phase2.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("scholarId", "name prn email");
    if (!phase2) {
      throw ApiError.notFound("Phase 2 record not found");
    }
    return phase2;
  }

  static async delete(id: string) {
    const phase2 = await Phase2.findByIdAndDelete(id);
    if (!phase2) {
      throw ApiError.notFound("Phase 2 record not found");
    }
    return phase2;
  }
}
