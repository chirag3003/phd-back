import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { maxLength, number } from "zod";

const racSchema = new Schema({
      scholarId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "Scholar ID is required"],
        ref: "Scholar"
      },

      committeeMembers: {
        type: [String],
        required: [true, "Committee members are required"]
      },
      
      researchTitle: {
        type: String,
        required: [true, "Research title is required"]
      },

      approvalLetterURL: {
        type: String,
        required: [true, "Research proposal URL is required"]
      },

      racDate: {
        type: Date,
        required: [true, "RAC date is required"]
      },

      status: {
        enum: ["pending", "approved", "rejected"]
      },


      
})

export type IRac = InferSchemaType<typeof racSchema>;
export const Rac = mongoose.model("Rac", racSchema);