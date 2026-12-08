import mongoose, { Schema, type Document } from 'mongoose';

export interface IPlan extends Document {
  id: string;
  name: 'CineBasic' | 'CinePlus 4K' | 'CineSphere Studio';
  priceMonthly: number;
  priceAnnual: number;
  resolution: string;
  simultaneousStreams: number;
  offlineDownloads: number;
  creatorStudio: boolean;
  badge?: string;
  description: string;
  features: string[];
}

const PlanSchema = new Schema<IPlan>(
  {
    id: { type: String, required: true, unique: true },
    name: {
      type: String,
      enum: ['CineBasic', 'CinePlus 4K', 'CineSphere Studio'],
      required: true,
    },
    priceMonthly: { type: Number, required: true },
    priceAnnual: { type: Number, required: true },
    resolution: { type: String, required: true },
    simultaneousStreams: { type: Number, required: true },
    offlineDownloads: { type: Number, required: true },
    creatorStudio: { type: Boolean, default: false },
    badge: { type: String },
    description: { type: String, required: true },
    features: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const PlanModel =
  (mongoose.models.Plan as mongoose.Model<IPlan>) || mongoose.model<IPlan>('Plan', PlanSchema);
