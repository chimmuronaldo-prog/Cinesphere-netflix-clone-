import mongoose, { Schema, type Document } from 'mongoose';

export interface IMedia extends Document {
  id: string;
  tmdbId?: number;
  type: 'movie' | 'tv';
  title: string;
  year: number;
  rating: number;
  genres: string[];
  duration?: string;
  seasons?: number;
  episodesCount?: number;
  description: string;
  posterUrl: string;
  backdropUrl: string;
  trailerYoutubeId?: string;
  demoVideoUrl: string;
  releaseStatus: 'released' | 'upcoming';
  releaseDateLabel?: string;
  cast?: { name: string; role: string }[];
  directorOrCreator?: string;
  maturityRating?: string;
  episodes?: { number: number; title: string; duration: string; synopsis: string }[];
  sections: string[];
}

const MediaSchema = new Schema<IMedia>(
  {
    id: { type: String, required: true, unique: true, index: true },
    tmdbId: { type: Number },
    type: { type: String, enum: ['movie', 'tv'], required: true, index: true },
    title: { type: String, required: true, index: true },
    year: { type: Number, required: true },
    rating: { type: Number, required: true },
    genres: { type: [String], default: [], index: true },
    duration: { type: String },
    seasons: { type: Number },
    episodesCount: { type: Number },
    description: { type: String, required: true },
    posterUrl: { type: String, required: true },
    backdropUrl: { type: String, required: true },
    trailerYoutubeId: { type: String },
    demoVideoUrl: { type: String, required: true },
    releaseStatus: { type: String, enum: ['released', 'upcoming'], default: 'released' },
    releaseDateLabel: { type: String },
    cast: { type: [{ name: String, role: String }], default: [] },
    directorOrCreator: { type: String },
    maturityRating: { type: String },
    episodes: {
      type: [{ number: Number, title: String, duration: String, synopsis: String }],
      default: [],
    },
    sections: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const MediaModel =
  (mongoose.models.Media as mongoose.Model<IMedia>) ||
  mongoose.model<IMedia>('Media', MediaSchema);
