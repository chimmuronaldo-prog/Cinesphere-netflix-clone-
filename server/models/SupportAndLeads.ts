import mongoose, { Schema, type Document } from 'mongoose';

export interface INewsletterLead extends Document {
  email: string;
}

const NewsletterLeadSchema = new Schema<INewsletterLead>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

export const NewsletterLeadModel =
  (mongoose.models.NewsletterLead as mongoose.Model<INewsletterLead>) ||
  mongoose.model<INewsletterLead>('NewsletterLead', NewsletterLeadSchema);

export interface ISupportTicket extends Document {
  email: string;
  topic: string;
  question: string;
}

const SupportTicketSchema = new Schema<ISupportTicket>(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    topic: { type: String, required: true },
    question: { type: String, required: true },
  },
  { timestamps: true }
);

export const SupportTicketModel =
  (mongoose.models.SupportTicket as mongoose.Model<ISupportTicket>) ||
  mongoose.model<ISupportTicket>('SupportTicket', SupportTicketSchema);
