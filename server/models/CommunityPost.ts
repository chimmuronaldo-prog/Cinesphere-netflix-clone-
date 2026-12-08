import mongoose, { Schema, type Document } from 'mongoose';

export interface ICommunityComment {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface ICommunityPost extends Document {
  postId: string;
  author: string;
  authorId?: string;
  handle: string;
  isCreator: boolean;
  avatarColor: string;
  title: string;
  mediaTag: string;
  content: string;
  artworkUrl?: string;
  likes: number;
  likedBy: string[];
  comments: ICommunityComment[];
  createdAtLabel: string;
}

const CommunityPostSchema = new Schema<ICommunityPost>(
  {
    postId: { type: String, required: true, unique: true },
    author: { type: String, required: true },
    authorId: { type: String },
    handle: { type: String, required: true },
    isCreator: { type: Boolean, default: false },
    avatarColor: { type: String, default: 'from-[#8500FF] to-[#5C00B8]' },
    title: { type: String, required: true },
    mediaTag: { type: String, default: 'CineSphere' },
    content: { type: String, required: true },
    artworkUrl: { type: String },
    likes: { type: Number, default: 1 },
    likedBy: { type: [String], default: [] },
    comments: {
      type: [{ id: String, author: String, text: String, time: String }],
      default: [],
    },
    createdAtLabel: { type: String, default: 'Just now' },
  },
  { timestamps: true }
);

export const CommunityPostModel =
  (mongoose.models.CommunityPost as mongoose.Model<ICommunityPost>) ||
  mongoose.model<ICommunityPost>('CommunityPost', CommunityPostSchema);
