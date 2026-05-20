import mongoose, { Schema, type InferSchemaType } from "mongoose";
//import { maxLength, number } from "zod";

const phase1Schema = new Schema({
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
    enum: ["pending", "approved", "rejected"],
  },

  submissionDate: {
    type: Date,
    required: [true, "Submission date is required"],
  },
});

export type IPhase1 = InferSchemaType<typeof phase1Schema>;
export const Phase1 = mongoose.model("Phase1", phase1Schema);
