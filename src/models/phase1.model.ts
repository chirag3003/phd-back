import mongoose, { Schema, type InferSchemaType } from "mongoose";

const phase1Schema = new Schema(
  {
    scholarId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Scholar ID is required"],
      ref: "Scholar",
    },

    markSheetURL: {
      type: String,
      required: [true, "Mark sheet URL is required"],
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    submissionDate: {
      type: Date,
      required: [true, "Submission date is required"],
    },
  },
  { timestamps: true },
);

export type IPhase1 = InferSchemaType<typeof phase1Schema>;
export const Phase1 = mongoose.model("Phase1", phase1Schema);
