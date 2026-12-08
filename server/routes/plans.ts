import { Router } from 'express';
import { isMongoConnected } from '../config/db';
import { PlanModel } from '../models/Plan';
import { UserModel, type PlanName } from '../models/User';
import { NewsletterLeadModel } from '../models/SupportAndLeads';
import { memoryStore } from '../seed/memoryStore';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth';

const router = Router();
const VALID_PLANS: PlanName[] = ['CineBasic', 'CinePlus 4K', 'CineSphere Studio'];

// GET /api/plans
router.get('/', async (_req, res) => {
  try {
    if (isMongoConnected()) {
      const plans = await PlanModel.find().sort({ priceMonthly: 1 }).lean();
      if (plans.length > 0) {
        res.json({ plans });
        return;
      }
    }

    res.json({ plans: memoryStore.plans });
  } catch {
    res.status(500).json({ error: 'Failed to load subscription plans.' });
  }
});

// POST /api/plans/subscribe
router.post('/subscribe', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    const { plan } = req.body as { plan?: PlanName };

    if (!plan || !VALID_PLANS.includes(plan)) {
      res.status(400).json({ error: 'Invalid subscription plan selected.' });
      return;
    }

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      user.plan = plan;
      if (plan === 'CineSphere Studio') {
        user.isCreatorProfile = true;
      }
      await user.save();
      res.json({
        message: `Subscribed to ${plan}`,
        plan: user.plan,
        isCreatorProfile: user.isCreatorProfile,
      });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    memUser.plan = plan;
    if (plan === 'CineSphere Studio') {
      memUser.isCreatorProfile = true;
    }
    res.json({
      message: `Subscribed to ${plan}`,
      plan: memUser.plan,
      isCreatorProfile: memUser.isCreatorProfile,
    });
  } catch {
    res.status(500).json({ error: 'Failed to update subscription plan.' });
  }
});

// POST /api/plans/newsletter
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body as { email?: string };
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (isMongoConnected()) {
      await NewsletterLeadModel.updateOne(
        { email: cleanEmail },
        { $setOnInsert: { email: cleanEmail } },
        { upsert: true }
      );
    } else {
      memoryStore.newsletterLeads.add(cleanEmail);
    }

    res.status(201).json({ ok: true, email: cleanEmail });
  } catch {
    res.status(500).json({ error: 'Failed to register email.' });
  }
});

export default router;
