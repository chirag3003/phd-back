import mongoose, { Schema, type InferSchemaType } from "mongoose";

const scholarSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxLength: [50, "Name must be less than 50 characters"],
    },

    profilePicture: {
      type: String,
      trim: true,
    },

    prn: {
      type: String,
      required: [true, "PRN is required"],
      trim: true,
      unique: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: [true, "Gender is required"],
    },

    dateOfBirth: {
      type: Date,
      required: [true, "Date of birth is required"],
    },

    category: {
      type: String,
      enum: ["General", "SC", "ST", "OBC", "EWS"],
      required: [true, "Category is required"],
    },

    admissionDate: {
      type: Date,
      required: [true, "Admission date is required"],
    },

    batchYear: {
      type: Number,
      required: [true, "Batch year is required"],
    },

    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      trim: true,
    },

    department: {
      type: String,
      required: [true, "Department is required"],
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      maxLength: [10, "Phone number must be 10 digits"],
      minLength: [10, "Phone number must be 10 digits"],
    },

    courseProgress: {
      type: String,
      enum: ["Phase 1", "Phase 2", "Phase 3", "Phase 4"],
    },

    supervisorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supervisor",
    },
  },
  { timestamps: true },
);

export type IScholar = InferSchemaType<typeof scholarSchema>;
export const Scholar = mongoose.model("Scholar", scholarSchema);