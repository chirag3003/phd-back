import mongoose, { Schema, type InferSchemaType } from "mongoose";

const supervisorSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxLength: [50, "Name must be less than 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    websiteLink: {
      type: String,
      required: [true, "Website link is required"],
      trim: true,
    },

    designation: {
      type: String,
      enum: ["Professor", "Associate Professor", "Assistant Professor", "Lecturer"],
    },

    department: {
      type: String,
      required: [true, "Department is required"],
    },

    interestArea: {
      type: [String],
      required: [true, "Interest area is required"],
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      maxLength: [10, "Phone number must be 10 digits"],
      minLength: [10, "Phone number must be 10 digits"],
    },

    profilePicture: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

export type ISupervisor = InferSchemaType<typeof supervisorSchema>;
export const Supervisor = mongoose.model("Supervisor", supervisorSchema);