import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { isMongoConnected } from '../config/db';
import { UserModel, type IUser, type PlanName } from '../models/User';
import { memoryStore, type MemoryUser } from '../seed/memoryStore';
import { requireAuth, signToken, type AuthenticatedRequest } from '../middleware/auth';

const router = Router();

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.map((p) => p[0]).join('').slice(0, 2) || 'CS').toUpperCase();
}

function serializeUser(u: IUser | MemoryUser) {
  const id = 'id' in u && typeof u.id === 'string' ? u.id : String((u as IUser)._id);
  return {
    id,
    name: u.name,
    email: u.email,
    plan: u.plan,
    isCreatorProfile: u.isCreatorProfile,
    creatorHandle: u.creatorHandle,
    creatorBio: u.creatorBio,
    avatarInitials: u.avatarInitials,
    wishlist: u.wishlist,
    notifyUpcoming: u.notifyUpcoming,
  };
}

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, plan } = req.body as {
      name?: string;
      email?: string;
      password?: string;
      plan?: PlanName;
    };

    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim() || 'CineSphere Member';
    const validPlans: PlanName[] = ['CineBasic', 'CinePlus 4K', 'CineSphere Studio'];
    const chosenPlan: PlanName = plan && validPlans.includes(plan) ? plan : 'CinePlus 4K';

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!password || password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatarInitials = computeInitials(cleanName);

    if (isMongoConnected()) {
      const existing = await UserModel.findOne({ email: cleanEmail });
      if (existing) {
        res.status(409).json({ error: 'An account with this email already exists.' });
        return;
      }

      const created = await UserModel.create({
        name: cleanName,
        email: cleanEmail,
        passwordHash,
        plan: chosenPlan,
        isCreatorProfile: chosenPlan === 'CineSphere Studio',
        creatorHandle: `@${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        creatorBio: 'CineSphere Cinema Member',
        avatarInitials,
        wishlist: ['interstellar', 'peaky-blinders'],
        notifyUpcoming: ['upcoming-dune-messiah'],
      });

      const token = signToken({ userId: String(created._id), email: created.email });
      res.status(201).json({ token, user: serializeUser(created) });
      return;
    }

    const existsMem = memoryStore.users.find((u) => u.email === cleanEmail);
    if (existsMem) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const newUser: MemoryUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      passwordHash,
      plan: chosenPlan,
      isCreatorProfile: chosenPlan === 'CineSphere Studio',
      creatorHandle: `@${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      creatorBio: 'CineSphere Cinema Member',
      avatarInitials,
      wishlist: ['interstellar', 'peaky-blinders'],
      notifyUpcoming: ['upcoming-dune-messiah'],
    };
    memoryStore.users.push(newUser);

    const token = signToken({ userId: newUser.id, email: newUser.email });
    res.status(201).json({ token, user: serializeUser(newUser) });
  } catch (err) {
    console.error('[Auth Signup Error]', err);
    res.status(500).json({ error: 'Failed to create account.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    if (isMongoConnected()) {
      const user = await UserModel.findOne({ email: cleanEmail });
      if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        res.status(401).json({ error: 'Invalid email or password.' });
        return;
      }

      const token = signToken({ userId: String(user._id), email: user.email });
      res.json({ token, user: serializeUser(user) });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.email === cleanEmail);
    if (!memUser || !(await bcrypt.compare(password, memUser.passwordHash))) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken({ userId: memUser.id, email: memUser.email });
    res.json({ token, user: serializeUser(memUser) });
  } catch (err) {
    console.error('[Auth Login Error]', err);
    res.status(500).json({ error: 'Failed to sign in.' });
  }
});

// POST /api/auth/demo
router.post('/demo', async (_req, res) => {
  try {
    if (isMongoConnected()) {
      const demo = await UserModel.findOne({ email: 'demo@cinesphere.tv' });
      if (demo) {
        const token = signToken({ userId: String(demo._id), email: demo.email });
        res.json({ token, user: serializeUser(demo) });
        return;
      }
    }

    const memDemo = memoryStore.users[0];
    const token = signToken({ userId: memDemo.id, email: memDemo.email });
    res.json({ token, user: serializeUser(memDemo) });
  } catch {
    res.status(500).json({ error: 'Failed to launch demo account.' });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      res.json({ user: serializeUser(user) });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ user: serializeUser(memUser) });
  } catch {
    res.status(500).json({ error: 'Failed to fetch user session.' });
  }
});

// PUT /api/auth/profile
router.put('/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    const { name, plan, isCreatorProfile, creatorHandle, creatorBio } = req.body as {
      name?: string;
      plan?: PlanName;
      isCreatorProfile?: boolean;
      creatorHandle?: string;
      creatorBio?: string;
    };

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }

      if (typeof name === 'string' && name.trim()) {
        user.name = name.trim();
        user.avatarInitials = computeInitials(name);
      }
      if (plan) user.plan = plan;
      if (typeof isCreatorProfile === 'boolean') user.isCreatorProfile = isCreatorProfile;
      if (typeof creatorHandle === 'string') user.creatorHandle = creatorHandle.trim();
      if (typeof creatorBio === 'string') user.creatorBio = creatorBio.trim();

      await user.save();
      res.json({ user: serializeUser(user) });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    if (typeof name === 'string' && name.trim()) {
      memUser.name = name.trim();
      memUser.avatarInitials = computeInitials(name);
    }
    if (plan) memUser.plan = plan;
    if (typeof isCreatorProfile === 'boolean') memUser.isCreatorProfile = isCreatorProfile;
    if (typeof creatorHandle === 'string') memUser.creatorHandle = creatorHandle.trim();
    if (typeof creatorBio === 'string') memUser.creatorBio = creatorBio.trim();

    res.json({ user: serializeUser(memUser) });
  } catch {
    res.status(500).json({ error: 'Failed to update profile.' });
  }
});

export default router;
