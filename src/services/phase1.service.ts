import { Phase1 } from "../models/phase1.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreatePhase1Input,
  UpdatePhase1Input,
} from "../schemas/phase1.schema.ts";

export class Phase1Service {
  static async findApprovedByScholarId(scholarId: string) {
    return Phase1.findOne({ scholarId, status: "approved" });
  }

  static async create(data: CreatePhase1Input) {
    return Phase1.create(data);
  }

  static async getAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Phase1.find()
        .populate("scholarId", "name prn email")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Phase1.countDocuments(),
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
    const phase1 = await Phase1.findById(id).populate(
      "scholarId",
      "name prn email",
    );
    if (!phase1) {
      throw ApiError.notFound("Phase 1 record not found");
    }
    return phase1;
  }

  static async getByScholarId(scholarId: string) {
    const phase1 = await Phase1.findOne({ scholarId }).populate(
      "scholarId",
      "name prn email",
    );
    if (!phase1) {
      throw ApiError.notFound("Phase 1 record not found for this scholar");
    }
    return phase1;
  }

  static async update(id: string, data: UpdatePhase1Input) {
    const phase1 = await Phase1.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("scholarId", "name prn email");
    if (!phase1) {
      throw ApiError.notFound("Phase 1 record not found");
    }
    return phase1;
  }

  static async delete(id: string) {
    const phase1 = await Phase1.findByIdAndDelete(id);
    if (!phase1) {
      throw ApiError.notFound("Phase 1 record not found");
    }
    return phase1;
  }
}
