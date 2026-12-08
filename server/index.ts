import http from 'node:http';
import { app } from './app';
import { connectDatabase, hasMongoUri } from './config/db';
import { ensureDatabaseSeeded } from './seed/seedData';

const PORT = Number(process.env.PORT) || 5001;
const HOST = process.env.HOST || '127.0.0.1';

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

  const server = http.createServer(app);

  server.on('error', (err) => {
    console.error('[CineSphere API] Server error:', err);
    process.exit(1);
  });

  server.listen(PORT, HOST, () => {
    console.log(`[CineSphere API] Express server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[CineSphere API] Startup failed:', err);
  process.exit(1);
});
