import mongoose, { Connection } from "mongoose";

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not defined. Add it to your .env or .env.local file.",
    );
  }

  return uri;
}

const mongoUri = getMongoUri();

interface MongooseCache {
  conn: Connection | null;
  promise: Promise<typeof mongoose> | null;
}

// Reuse connection across hot reloads in development
declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cache: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cache;
}

/**
 * Connect to MongoDB via Mongoose.
 * Returns cached connection when available to avoid duplicate pools in dev.
 */
async function connectToDatabase(): Promise<Connection> {
  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(mongoUri);
  }

  const mongooseInstance = await cache.promise;
  cache.conn = mongooseInstance.connection;

  return cache.conn;
}

export default connectToDatabase;
