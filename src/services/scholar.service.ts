import { Scholar } from "../models/scholar.model.ts";
import { Phase1 } from "../models/phase1.model.ts";
import { Phase2 } from "../models/phase2.model.ts";
import { Phase3 } from "../models/phase3.model.ts";
import { Phase4 } from "../models/phase4.model.ts";
import { ApiError } from "../lib/api-error.ts";
import type {
  CreateScholarInput,
  UpdateScholarInput,
} from "../schemas/scholar.schema.ts";

export class ScholarService {
  static async create(data: CreateScholarInput) {
    return Scholar.create(data);
  }

  static async getAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Scholar.find()
        .populate("supervisorId")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Scholar.countDocuments(),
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
    const scholar = await Scholar.findById(id).populate("supervisorId");
    if (!scholar) {
      throw ApiError.notFound("Scholar not found");
    }
    return scholar;
  }

  static async updateCourseProgress(id: string, status: "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4") {
    await Scholar.updateOne(
      { _id: id },
      {
        $set: {
          courseProgress: status,
        },
      },
    );
    return Scholar.findById(id);
  }

  static async getByPrn(prn: string) {
    return Scholar.findOne({ prn }).populate("supervisorId");
  }

  static async getBySupervisorId(supervisorId: string) {
    return Scholar.find({ supervisorId })
      .populate("supervisorId")
      .sort({ createdAt: -1 });
  }

  static async update(id: string, data: UpdateScholarInput) {
    const scholar = await Scholar.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("supervisorId");
    if (!scholar) {
      throw ApiError.notFound("Scholar not found");
    }
    return scholar;
  }

  static async delete(id: string) {
    const scholar = await Scholar.findByIdAndDelete(id);
    if (!scholar) {
      throw ApiError.notFound("Scholar not found");
    }
    await Promise.all([
      Phase1.deleteMany({ scholarId: id }),
      Phase2.deleteMany({ scholarId: id }),
      Phase3.deleteMany({ scholarId: id }),
      Phase4.deleteMany({ scholarId: id }),
    ]);
    return scholar;
  }
}
