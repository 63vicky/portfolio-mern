import mongoose from 'mongoose';

const cache = (globalThis.__mongooseCache ??= { conn: null, promise: null });

const dbConnection = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = process.env.MONGODB_URI?.trim();
  if (!mongoUri) {
    const err = new Error('MONGODB_URI is not set');
    console.error('Database connection error:', err.message);
    throw err;
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(mongoUri, {
        dbName: 'PORTFOLIO-MERN',
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => {
        console.log('Connected to the database');
        return m.connection;
      })
      .catch((error) => {
        cache.promise = null;
        console.error('Database connection error:', error.message);
        throw error;
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
};
export default dbConnection;
