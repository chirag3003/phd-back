import { Scholar } from "../models/scholar.model.ts";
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
    const post = await Scholar.findById(id).populate("supervisorId");
    if (!post) {
      throw ApiError.notFound("Scholar not found");
    }
    return post;
  }

  static async update(id: string, data: UpdateScholarInput) {
    const post = await Scholar.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).populate("supervisorId");
    if (!post) {
      throw ApiError.notFound("Scholar not found");
    }
    return post;
  }

  static async delete(id: string) {
    const post = await Scholar.findByIdAndDelete(id);
    if (!post) {
      throw ApiError.notFound("Scholar not found");
    }
    return post;
  }
}
