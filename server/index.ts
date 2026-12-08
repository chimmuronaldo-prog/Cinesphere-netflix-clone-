import { app } from './app';
import { connectDatabase, hasMongoUri } from './config/db';
import { ensureDatabaseSeeded } from './seed/seedData';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  if (hasMongoUri()) {
    const connected = await connectDatabase();
    if (connected) {
      await ensureDatabaseSeeded();
      console.log('[CineSphere API] Connected to MongoDB and verified seed data.');
    }
  } else {
    console.log('[CineSphere API] MONGODB_URI not set — running with seeded in-memory store.');
  }

  app.listen(PORT, () => {
    console.log(`[CineSphere API] Express server listening on http://127.0.0.1:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[CineSphere API] Startup failed:', err);
  process.exit(1);
});
