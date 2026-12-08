import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase, hasMongoUri, isMongoConnected } from './config/db';
import { ensureDatabaseSeeded } from './seed/seedData';
import authRoutes from './routes/auth';
import mediaRoutes from './routes/media';
import wishlistRoutes from './routes/wishlist';
import plansRoutes from './routes/plans';
import communityRoutes from './routes/community';
import supportRoutes from './routes/support';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Ensure MongoDB is connected & seeded on first request if MONGODB_URI is configured
app.use(async (_req, _res, next) => {
  if (hasMongoUri()) {
    const connected = await connectDatabase();
    if (connected) {
      try {
        await ensureDatabaseSeeded();
      } catch (err) {
        console.warn('[CineSphere Seed Warning]', err);
      }
    }
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'CineSphere REST API',
    database: isMongoConnected() ? 'mongodb' : 'in-memory',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/plans', plansRoutes);
app.use('/api/community', communityRoutes);
app.use('/api', supportRoutes);

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

export default app;
