import mongoose, { Schema, type InferSchemaType } from "mongoose";

const phase3Schema = new Schema(
  {
    scholarId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Scholar ID is required"],
      ref: "Scholar",
    },

    progressReportURL: {
      type: String,
      required: [true, "Progress report URL is required"],
    },

    status: {
      type: String,
      enum: ["approved", "rejected"],
      required: [true, "Status is required"],
    },

    seminarNo: {
      type: Number,
      required: [true, "Seminar number is required"],
      min: [1, "Seminar number must be at least 1"],
      max: [6, "Seminar number must be at most 6"],
    },
  },
  { timestamps: true },
);

export type IPhase3 = InferSchemaType<typeof phase3Schema>;
export const Phase3 = mongoose.model("Phase3", phase3Schema);
