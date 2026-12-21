import mongoose, { Schema, type InferSchemaType } from "mongoose";

const ContactInquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    projectType: { type: String, required: true },
    budget: { type: String, default: "Flexible" },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export type ContactInquiryDocument = InferSchemaType<
  typeof ContactInquirySchema
>;

export const ContactInquiry =
  mongoose.models.ContactInquiry ||
  mongoose.model("ContactInquiry", ContactInquirySchema);
