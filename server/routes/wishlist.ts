import { Router } from 'express';
import { isMongoConnected } from '../config/db';
import { UserModel } from '../models/User';
import { MediaModel } from '../models/Media';
import { memoryStore } from '../seed/memoryStore';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// GET /api/wishlist
router.get('/', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      const items = await MediaModel.find({ id: { $in: user.wishlist } }).lean();
      res.json({
        wishlistIds: user.wishlist,
        notifyIds: user.notifyUpcoming,
        items,
      });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    const items = memoryStore.media.filter((m) => memUser.wishlist.includes(m.id));
    res.json({
      wishlistIds: memUser.wishlist,
      notifyIds: memUser.notifyUpcoming,
      items,
    });
  } catch {
    res.status(500).json({ error: 'Failed to load wishlist.' });
  }
});

// POST /api/wishlist/:mediaId (Toggle wishlist item)
router.post('/:mediaId', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    const mediaId = String(req.params.mediaId);

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      const exists = user.wishlist.includes(mediaId);
      user.wishlist = exists
        ? user.wishlist.filter((id) => id !== mediaId)
        : [mediaId, ...user.wishlist];
      await user.save();
      res.json({ wishlistIds: user.wishlist, saved: !exists });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    const exists = memUser.wishlist.includes(mediaId);
    memUser.wishlist = exists
      ? memUser.wishlist.filter((id) => id !== mediaId)
      : [mediaId, ...memUser.wishlist];

    res.json({ wishlistIds: memUser.wishlist, saved: !exists });
  } catch {
    res.status(500).json({ error: 'Failed to update wishlist.' });
  }
});

// DELETE /api/wishlist/:mediaId
router.delete('/:mediaId', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    const mediaId = String(req.params.mediaId);

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      user.wishlist = user.wishlist.filter((id) => id !== mediaId);
      await user.save();
      res.json({ wishlistIds: user.wishlist });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    memUser.wishlist = memUser.wishlist.filter((id) => id !== mediaId);
    res.json({ wishlistIds: memUser.wishlist });
  } catch {
    res.status(500).json({ error: 'Failed to remove item from wishlist.' });
  }
});

// POST /api/wishlist/notify/:mediaId
router.post('/notify/:mediaId', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.auth!.userId;
    const mediaId = String(req.params.mediaId);

    if (isMongoConnected()) {
      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      const exists = user.notifyUpcoming.includes(mediaId);
      user.notifyUpcoming = exists
        ? user.notifyUpcoming.filter((id) => id !== mediaId)
        : [mediaId, ...user.notifyUpcoming];
      await user.save();
      res.json({ notifyIds: user.notifyUpcoming, notified: !exists });
      return;
    }

    const memUser = memoryStore.users.find((u) => u.id === userId);
    if (!memUser) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    const exists = memUser.notifyUpcoming.includes(mediaId);
    memUser.notifyUpcoming = exists
      ? memUser.notifyUpcoming.filter((id) => id !== mediaId)
      : [mediaId, ...memUser.notifyUpcoming];

    res.json({ notifyIds: memUser.notifyUpcoming, notified: !exists });
  } catch {
    res.status(500).json({ error: 'Failed to toggle reminder.' });
  }
});

export default router;
