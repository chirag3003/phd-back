import mongoose, { Schema, type InferSchemaType } from "mongoose";

const phase2Schema = new Schema(
  {
    scholarId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Scholar ID is required"],
      ref: "Scholar",
    },

    committeeMembers: {
      type: [String],
      required: [true, "Committee members are required"],
    },

    researchTitle: {
      type: String,
      required: [true, "Research title is required"],
    },

    approvalLetterURL: {
      type: String,
      required: [true, "Research proposal URL is required"],
    },

    racDate: {
      type: Date,
      required: [true, "RAC date is required"],
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export type IPhase2 = InferSchemaType<typeof phase2Schema>;
export const Phase2 = mongoose.model("Phase2", phase2Schema);
