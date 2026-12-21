import mongoose, { Schema, type InferSchemaType } from "mongoose";

const MetricSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    badge: { type: String, required: true },
    summary: { type: String, required: true },
    demoUrl: { type: String, default: "#" },
    accentGradient: { type: String, required: true },
    metrics: { type: [MetricSchema], default: [] },
    features: { type: [String], default: [] },
    techStack: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type ProjectDocument = InferSchemaType<typeof ProjectSchema>;

export const Project =
  mongoose.models.Project || mongoose.model("Project", ProjectSchema);
