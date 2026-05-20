import mongoose, { Schema, set, type InferSchemaType } from "mongoose";

const phase4Schema = new Schema({
  scholarId: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, "Scholar ID is required"],
    ref: "Scholar",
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
  setpC: {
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
});

// Compound index to ensure a scholar can't have duplicate seminar numbers
phase4Schema.index({ scholarId: 1, seminarNo: 1 }, { unique: true });

export type IPhase4 = InferSchemaType<typeof phase4Schema>;
export const Phase4 = mongoose.model("Phase4", phase4Schema);
