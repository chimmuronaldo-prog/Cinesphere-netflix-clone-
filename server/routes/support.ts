import { Router } from 'express';
import { isMongoConnected } from '../config/db';
import { SupportTicketModel } from '../models/SupportAndLeads';
import { SEED_FAQS } from '../seed/seedData';
import { memoryStore } from '../seed/memoryStore';

const router = Router();

// GET /api/faqs
router.get('/faqs', (_req, res) => {
  res.json({ faqs: SEED_FAQS });
});

// POST /api/support/questions
router.post('/support/questions', async (req, res) => {
  try {
    const { email, topic, question } = req.body as {
      email?: string;
      topic?: string;
      question?: string;
    };

    if (!email?.trim() || !question?.trim()) {
      res.status(400).json({ error: 'Email and question are required.' });
      return;
    }

    if (isMongoConnected()) {
      const ticket = await SupportTicketModel.create({
        email: email.trim().toLowerCase(),
        topic: topic?.trim() || 'General',
        question: question.trim(),
      });
      res.status(201).json({ ok: true, ticketId: String(ticket._id) });
      return;
    }

    const id = `ticket-${Date.now()}`;
    memoryStore.supportQuestions.push({
      id,
      email: email.trim().toLowerCase(),
      topic: topic?.trim() || 'General',
      question: question.trim(),
      createdAt: new Date().toISOString(),
    });
    res.status(201).json({ ok: true, ticketId: id });
  } catch {
    res.status(500).json({ error: 'Failed to submit support question.' });
  }
});

export default router;
