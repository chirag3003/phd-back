import { Phase3 } from "../models/phase3.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreatePhase3Input,
  UpdatePhase3Input,
} from "../schemas/phase3.schema.ts";

export class Phase3Service {
  static async findApprovedSeminar(scholarId: string, seminarNo: number) {
    return Phase3.findOne({ scholarId, seminarNo, status: "approved" });
  }

  static async create(data: CreatePhase3Input) {
    return Phase3.create(data);
  }

  static async getAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Phase3.find()
        .populate("scholarId", "name prn email")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Phase3.countDocuments(),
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
    const phase3 = await Phase3.findById(id).populate(
      "scholarId",
      "name prn email",
    );
    if (!phase3) {
      throw ApiError.notFound("Phase 3 record not found");
    }
    return phase3;
  }

  static async getByScholarId(scholarId: string) {
    const records = await Phase3.find({ scholarId })
      .populate("scholarId", "name prn email")
      .sort({ seminarNo: 1 });
    if (!records.length) {
      throw ApiError.notFound("Phase 3 records not found for this scholar");
    }
    return records;
  }

  static async update(id: string, data: UpdatePhase3Input) {
    const phase3 = await Phase3.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("scholarId", "name prn email");
    if (!phase3) {
      throw ApiError.notFound("Phase 3 record not found");
    }
    return phase3;
  }

  static async delete(id: string) {
    const phase3 = await Phase3.findByIdAndDelete(id);
    if (!phase3) {
      throw ApiError.notFound("Phase 3 record not found");
    }
    return phase3;
  }
}
