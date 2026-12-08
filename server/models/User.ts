import mongoose, { Schema, type Document } from 'mongoose';

export type PlanName = 'CineBasic' | 'CinePlus 4K' | 'CineSphere Studio';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  plan: PlanName;
  isCreatorProfile: boolean;
  creatorHandle: string;
  creatorBio: string;
  avatarInitials: string;
  wishlist: string[];
  notifyUpcoming: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    plan: {
      type: String,
      enum: ['CineBasic', 'CinePlus 4K', 'CineSphere Studio'],
      default: 'CinePlus 4K',
    },
    isCreatorProfile: { type: Boolean, default: false },
    creatorHandle: { type: String, default: '' },
    creatorBio: { type: String, default: '' },
    avatarInitials: { type: String, default: 'CS' },
    wishlist: { type: [String], default: ['interstellar', 'peaky-blinders'] },
    notifyUpcoming: { type: [String], default: ['upcoming-dune-messiah'] },
  },
  { timestamps: true }
);

export const UserModel =
  (mongoose.models.User as mongoose.Model<IUser>) || mongoose.model<IUser>('User', UserSchema);
