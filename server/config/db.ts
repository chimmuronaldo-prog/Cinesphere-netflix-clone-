import mongoose from 'mongoose';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __cinesphereMongoose: MongooseCache | undefined;
}

const cache: MongooseCache = globalThis.__cinesphereMongoose || {
  conn: null,
  promise: null,
};
globalThis.__cinesphereMongoose = cache;

export function hasMongoUri(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export async function connectDatabase(): Promise<boolean> {
  if (!hasMongoUri()) {
    return false;
  }

  if (cache.conn && mongoose.connection.readyState === 1) {
    return true;
  }

  if (!cache.promise) {
    const uri = process.env.MONGODB_URI!.trim();
    cache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => {
        cache.conn = m;
        return m;
      })
      .catch((err) => {
        cache.promise = null;
        console.warn('[CineSphere DB] MongoDB connection failed, falling back to in-memory store:', err.message);
        throw err;
      });
  }

  try {
    await cache.promise;
    return mongoose.connection.readyState === 1;
  } catch {
    return false;
  }
}
