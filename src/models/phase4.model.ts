import mongoose, { Schema, type InferSchemaType } from "mongoose";

const phase4Schema = new Schema(
  {
    scholarId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Scholar ID is required"],
      ref: "Scholar",
      unique: true,
    },
    stepA: {
      progressReportURL: {
        type: String,
        required: [true, "Progress report URL is required"],
      },
      panelMembers: [String],
    },
    stepB: {
      progressReportURL: {
        type: String,
        required: [true, "Progress report URL is required"],
      },
      panelMembers: [String],
    },
    stepC: {
      progressReportURL: {
        type: String,
        required: [true, "Progress report URL is required"],
      },
      panelMembers: [String],
    },
    stepD: {
      markDegreeAwarded: {
        type: Boolean,
      },
    },
  },
  { timestamps: true },
);

export type IPhase4 = InferSchemaType<typeof phase4Schema>;
export const Phase4 = mongoose.model("Phase4", phase4Schema);
